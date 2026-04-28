# API Notes

The server uses Sequelize models as the source of truth and calls `sequelize.sync()` at startup for a simple screening-project setup. `src/database/schema.sql` mirrors the intended PostgreSQL schema for review.

Production hardening included:

- bcrypt password hashing
- JWT bearer authentication
- Helmet security headers
- request rate limiting
- centralized error handling
- Joi request validation
- per-user task ownership checks on every task query
