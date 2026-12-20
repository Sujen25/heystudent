# Backend Instructions

- Use Python and Flask for all backend implementation.
- Keep application configuration in environment variables and never commit secrets or credentials.
- Organize routes, services, and data access into separate modules with clear responsibilities.
- Use Flask blueprints to group related endpoints.
- Validate and sanitize all request input before use.
- Use appropriate HTTP methods and status codes for REST-style endpoints.
- Return consistent JSON response structures and descriptive error messages.
- Centralize error handling with Flask error handlers.
- Do not expose internal exceptions, stack traces, database details, or secrets in API responses.
- Use parameterized queries or an ORM to prevent SQL injection.
- Apply authentication and authorization checks consistently to protected routes.
- Hash passwords with a strong password-hashing library; never store plaintext passwords.
- Implement rate limiting and input-size limits for public or security-sensitive endpoints.
- Add logging for important application events and failures without logging sensitive data.
- Configure CORS explicitly and restrict allowed origins, methods, and headers.
- Add focused tests for routes, validation, authorization, and database behavior.
