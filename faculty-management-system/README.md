# Faculty Management System

A NestJS REST API following the controller → service → DTO structure of the existing course-management project. It uses TypeORM with a local SQLite database; no separate database server is needed.

## Run

```bash
cd faculty-management-system
npm install
npm run start:dev
```

On startup, TypeORM creates `faculties.sqlite` and its `faculties` table automatically. The database file is ignored by Git. `synchronize: true` is intended for local development only; use migrations for production.

## Create a faculty

```bash
curl -X POST http://localhost:3000/faculties/create-faculty \
  -H 'Content-Type: application/json' \
  -d '{"Id":"23898-2880-203","Name":"mr. NewFaculty","expertise":"Machine Learning","noOfPublication":30}'
```

A successful request returns HTTP 201 and the saved faculty. `Id` and `Name` are case-sensitive. Invalid input returns 400; an existing `Id` returns 409.

```bash
npm run build
npm test
```
