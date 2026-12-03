# Farm Connect — MERN Application

Farm Connect is a full-stack web application built to connect farmers and buyers through agricultural product and livestock-related workflows.

The repository contains a React client and an Express/Node.js API backed by MongoDB. The code includes user authentication, feed and livestock features, request workflows, Redux state management, multilingual UI resources and Swagger API documentation.

## Main technologies

- React 18
- Node.js and Express
- MongoDB and Mongoose
- Redux Toolkit and React Redux
- Axios
- JWT-based authentication
- Swagger UI and swagger-jsdoc
- i18next for localization

## Repository layout

The original application source is retained in the folder exported with the project:

```text
<project-folder>/
  nodeapp/       Express API, routes, controllers, models and Swagger docs
  reactapp/      React frontend, components, Redux and locale resources
  package.json   Original workspace metadata
```

## Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB connection string
- A browser for the React application

## Backend setup

Open a terminal in the `nodeapp` directory:

```bash
npm install
```

Create a local `.env` file for environment-specific configuration. Do not commit database credentials, JWT secrets, API keys or other private values.

The current backend source connects to a local MongoDB database named `FarmConnect` and listens on port 8080. Review `nodeapp/index.js` and configure the database connection, CORS origin and server settings for your own environment before running it.

Start the backend:

```bash
npm start
```

Swagger documentation is mounted at `/api-docs` when the backend is running.

## Frontend setup

Open another terminal in the `reactapp` directory:

```bash
npm install
npm start
```

The frontend API base URL is currently configured in `reactapp/src/apiConfig.js`. Update it to match your local backend address before starting the client.

Create a production build with:

```bash
npm run build
```

## Testing

The backend and frontend each define test scripts in their package manifests. Run the relevant test command from the corresponding directory:

```bash
npm test
```

The root workspace currently does not provide a unified test runner. Confirm the test configuration and available test files in each application before relying on test results.

## Security and repository hygiene

- Use environment variables for secrets and connection strings.
- Never commit personal access tokens, credentials, private keys or production logs.
- Rotate any credential that has previously been committed.
- Review CORS origins and database settings before deployment.
- Use synthetic or appropriately anonymized sample data in public demonstrations.

## Scope and limitations

This README documents the structure and configuration visible in the repository. The application has not been independently deployed or end-to-end tested as part of this documentation update. The current backend includes environment-specific development URLs and a local MongoDB connection that should be configured before reuse.
