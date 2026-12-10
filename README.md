# Project

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.29.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Backend connection

Start the Spring Boot backend from `../conference-backend`:

```bash
mvn spring-boot:run
```

Then start this Angular application with `npm start`. The development server proxies `/api`
requests to `http://localhost:8400`, so the frontend can load conferences and submit reservations
without browser CORS configuration. The backend uses an in-memory H2 database and reloads its
sample data when restarted. For a direct local API URL instead of the proxy, copy `.env.example`
to `.env`; `npm start` and `npm run build` load `API_BASE_URL` from that file.

## Vercel frontend with a local backend (ngrok)

Vercel cannot reach `localhost` on your PC. To use the PC backend for a demo, keep the PC, Spring
Boot, and ngrok running. In PowerShell, start Spring Boot with the exact Vercel origin allowed and
the H2 console disabled:

```powershell
$env:APP_CORS_ALLOWED_ORIGINS = "http://localhost:4200,https://your-app.vercel.app"
$env:SPRING_H2_CONSOLE_ENABLED = "false"
cd ..\conference-backend
mvn spring-boot:run
```

In another terminal, expose port 8400:

```powershell
ngrok http 8400
```

Copy the HTTPS forwarding URL from ngrok. In Vercel project settings, add the environment variable
`API_BASE_URL` with the value `https://your-ngrok-host.ngrok-free.app/api` for every environment you
deploy (Production and Preview), then redeploy. The Vercel environment variable takes priority over
the local `.env` file. The `vercel.json` config builds the Angular app and routes SPA pages
correctly. If the variable is missing, the build prints instructions explaining how to set it. If
ngrok gives you a different URL after restarting, update the Vercel variable and redeploy.

The tunnel makes this unauthenticated demo API publicly reachable; CORS is not authentication.
Use sample data only. The H2 database is in memory, so it is not persistent.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
