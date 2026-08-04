# AngularJS Todo Application

A complete Todo application built with AngularJS 1.8, UI-Router, and a mock REST API. Designed as a realistic source application for framework migration exercises.

## Prerequisites

- Node.js (v14 or later)
- npm (v6 or later)
- Google Chrome (for running tests with ChromeHeadless)

## Setup

```bash
cd angularjs-todo-app
npm install
```

## Running the Application

Start both the frontend server and mock API:

```bash
npm start
```

This runs two processes concurrently:
- **Frontend**: http://localhost:3000 (served by http-server)
- **Mock API**: http://localhost:3001 (served by json-server)

### Running processes individually

```bash
# Start just the mock API
npm run api

# Start just the frontend server
npm run serve
```

## Running Tests

```bash
npm test
```

To run tests in watch mode:

```bash
npm run test:watch
```

## Application Structure

```
angularjs-todo-app/
├── src/
│   ├── index.html              # Main HTML shell
│   ├── app.module.js           # AngularJS module definition
│   ├── app.routes.js           # UI-Router state configuration
│   ├── app.run.js              # Application run block (rootScope events)
│   ├── styles/
│   │   └── app.css             # Application styles
│   ├── todos/
│   │   ├── todo-list.controller.js
│   │   ├── todo-list.html
│   │   ├── todo-detail.controller.js
│   │   ├── todo-detail.html
│   │   ├── todo-form.controller.js
│   │   ├── todo-form.html
│   │   ├── todo.service.js     # API communication service
│   │   ├── todo.filter.js      # Custom status+search filter
│   │   └── todo.directive.js   # Todo status display directive
│   └── shared/
│       ├── notification.service.js
│       ├── loading.directive.js
│       └── confirm-delete.directive.js
├── tests/
│   ├── unit/                   # Unit tests for all components
│   └── integration/            # Integration/workflow tests
├── mock-api/
│   └── db.json                 # Seed data for json-server
├── package.json
├── karma.conf.js
└── README.md
```

## Routes

| Route | Description |
|-------|-------------|
| `/todos` | Todo list with search and filters |
| `/todos/new` | Create a new todo |
| `/todos/:id` | Todo detail view |
| `/todos/:id/edit` | Edit an existing todo |

Unknown routes redirect to `/todos`.

## API Endpoints

The mock API (json-server) provides:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /todos | List all todos |
| GET | /todos/:id | Get a single todo |
| POST | /todos | Create a todo |
| PUT | /todos/:id | Replace a todo |
| PATCH | /todos/:id | Partially update a todo |
| DELETE | /todos/:id | Delete a todo |

## AngularJS Patterns Used

- Module definition and dependency injection
- `$scope`-based controllers
- Factory services with `$http`
- UI-Router states and `$stateParams`
- Custom filter (status + search)
- Custom directives with isolate scope
- `$watch` for reactive updates
- `$rootScope.$broadcast` for cross-component communication
- AngularJS form validation (`$invalid`, `$touched`, `$error`)
- Template directives: `ng-repeat`, `ng-model`, `ng-click`, `ng-submit`, `ng-if`, `ng-show`, `ng-class`

## Troubleshooting

### Port conflicts

If port 3000 or 3001 is in use, modify the scripts in `package.json`:
- Change `-p 3000` for the frontend
- Change `--port 3001` for the API (also update `API_URL` in `todo.service.js`)

### Tests fail with "Chrome not found"

Ensure Google Chrome is installed. On CI, the `ChromeHeadless` launcher requires Chrome to be available in the system PATH.

### API connection errors

Make sure the mock API is running (`npm run api`) before using the application. The frontend expects the API at `http://localhost:3001`.
