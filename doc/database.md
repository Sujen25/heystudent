# Database Standards

## Mandatory rule

PostgreSQL is the **only** database allowed in this project. AI agents must not introduce, configure, or suggest any other database engine (SQLite, MySQL, MariaDB, MongoDB, etc.), including for tests, prototypes, or local development.

## Requirements

- Use PostgreSQL for all persistent data, in every environment.
- Connect through the `DATABASE_URL` environment variable (loaded via `python-dotenv`). Never hardcode credentials or commit secrets.
- Use the existing stack: Flask-SQLAlchemy with the `psycopg` (v3) driver. Connection URLs use the `postgresql+psycopg://` scheme.
- Define schema changes through the ORM models/migrations; do not create ad-hoc tables outside them.
- Use parameterized queries or the ORM; never build SQL via string concatenation.
- Tests must run against a PostgreSQL database, not an in-memory substitute.

## Prohibited

- Adding other database drivers or dependencies to `requirements.txt`.
- Using SQLite files or `sqlite://` URLs.
- Using non-Postgres-specific SQL dialects or features that break PostgreSQL compatibility.

## If a task conflicts with this document

Stop and report the conflict before making changes.
