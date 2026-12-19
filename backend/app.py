import os
import re

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

db = SQLAlchemy()


class Student(db.Model):
    __tablename__ = "students"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    address = db.Column(db.String(255), nullable=False)
    contact_number = db.Column(db.String(20), nullable=False)
    guardian_name = db.Column(db.String(150), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), server_default=db.func.now())

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "address": self.address,
            "contact_number": self.contact_number,
            "guardian_name": self.guardian_name,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


FIELDS = {
    "name": 150,
    "address": 255,
    "contact_number": 20,
    "guardian_name": 150,
}
PHONE_RE = re.compile(r"^\+?[0-9][0-9\s\-]{5,18}$")


def validate(data):
    if not isinstance(data, dict):
        return None, {"_": "JSON object body required"}
    clean, errors = {}, {}
    for field, max_len in FIELDS.items():
        value = data.get(field)
        if not isinstance(value, str) or not value.strip():
            errors[field] = "required"
        elif len(value.strip()) > max_len:
            errors[field] = f"max {max_len} characters"
        else:
            clean[field] = value.strip()
    if "contact_number" not in errors and not PHONE_RE.match(clean["contact_number"]):
        errors["contact_number"] = "invalid phone number"
    return clean, errors


def create_app():
    app = Flask(__name__)
    url = os.environ["DATABASE_URL"]
    # SQLAlchemy needs the psycopg (v3) driver prefix
    if url.startswith("postgres://"):
        url = url.replace("postgres://", "postgresql://", 1)
    if url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+psycopg://", 1)
    app.config["SQLALCHEMY_DATABASE_URI"] = url
    app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {"pool_pre_ping": True}
    CORS(app, origins=os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(","))
    db.init_app(app)

    with app.app_context():
        db.create_all()

    @app.post("/api/students")
    def create_student():
        clean, errors = validate(request.get_json(silent=True))
        if errors:
            return jsonify({"errors": errors}), 400
        student = Student(**clean)
        db.session.add(student)
        db.session.commit()
        return jsonify(student.to_dict()), 201

    @app.get("/api/students")
    def list_students():
        students = Student.query.order_by(Student.id.desc()).all()
        return jsonify([s.to_dict() for s in students])

    @app.get("/api/students/<int:student_id>")
    def get_student(student_id):
        return jsonify(db.get_or_404(Student, student_id).to_dict())

    @app.errorhandler(404)
    def not_found(_):
        return jsonify({"error": "not found"}), 404

    return app


if __name__ == "__main__":
    create_app().run(port=int(os.environ.get("PORT", 5000)), debug=True)
