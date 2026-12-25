# EventHub

**An event management application built with Angular.**

EventHub is a web application designed to simplify event discovery, registration, and management. It provides dedicated experiences for students and event organizers, with role-based navigation and protected routes.

## Overview

EventHub allows users to explore available events, view event details, and manage their reservations. Organizers can create and manage events through dedicated interfaces.

The application was developed with Angular and TypeScript, following a component-based architecture and using modern Angular features such as standalone components and Signals.

## Features

### Event Discovery

- Browse available events.
- Search for events.
- Filter events by category.
- Sort events according to available criteria.
- View detailed information about each event.
- Check event availability.

### Student Features

- Access the student interface.
- Reserve places for events.
- Specify personal information during registration.
- Select the number of places to reserve.
- Validate reservation requirements.
- View personal reservations.
- Prevent duplicate reservations for the same event.

### Organizer Features

- Access a dedicated organizer interface.
- View the organizer dashboard.
- Create new events.
- Edit existing events.
- Access organizer-specific functionality.

### Authentication & Navigation

- User authentication interface.
- Role-based navigation.
- Protected routes using Angular route guards.
- Separate access rules for authenticated users and organizers.
- Custom 404 page for unknown routes.

## Screenshots

Application screenshots are available in the `docs/screenshots/` directory.

### Event Discovery

![Event List](docs/screenshots/home.png)

### Event Details

![Event Details](docs/screenshots/event-details.png)

### Authentication

![Login](docs/screenshots/login.png)

### Event Reservation

![Reservation](docs/screenshots/reservation.png)

### Student Reservations

![My Reservations](docs/screenshots/my-reservations.png)

### Organizer Dashboard

![Organizer Dashboard](docs/screenshots/organizer-dashboard.png)

### Event Creation

![Create Event](docs/screenshots/create-event.png)

## Technology Stack

| Technology      | Purpose                      |
| --------------- | ---------------------------- |
| Angular 22      | Frontend framework           |
| TypeScript      | Application logic            |
| Angular Router  | Application navigation       |
| Angular Signals | Reactive state management    |
| Angular Forms   | Form handling and validation |
| HTML5           | Application structure        |
| CSS3            | Styling                      |
| RxJS            | Reactive programming         |
| Vitest          | Unit testing                 |
| npm             | Package management           |

## Architecture

EventHub follows a modular Angular application structure.

```text
src/
└── app/
    ├── composants/
    │   ├── carte-evenement/
    │   ├── en-tete/
    │   └── pied-page/
    │
    ├── donnees/
    │
    ├── guards/
    │   ├── auth-guard.ts
    │   └── organisateur-guard.ts
    │
    ├── modeles/
    │   ├── evenement.ts
    │   ├── reservation.ts
    │   └── utilisateur.ts
    │
    ├── pages/
    │   ├── connexion/
    │   ├── detail-evenement/
    │   ├── liste-evenements/
    │   ├── mes-reservations/
    │   ├── modifier-evenement/
    │   ├── nouvel-evenement/
    │   ├── page-not-found/
    │   ├── reservation/
    │   └── tableau-de-bord-organisateur/
    │
    ├── pipes/
    │
    ├── services/
    │   ├── evenements.ts
    │   ├── reservations.ts
    │   └── session.ts
    │
    └── validators/
```

### Main Angular Concepts

- **Standalone Components:** Components are organized without relying on traditional NgModules.
- **Services:** Business logic and application state are separated from presentation components.
- **Dependency Injection:** Angular's dependency injection system is used to access application services.
- **Signals:** Reactive state management is implemented using Angular Signals and computed values.
- **Route Guards:** Access to protected routes is controlled through authentication and organizer guards.
- **Pipes:** Custom pipes handle event filtering, sorting, and place availability presentation.
- **Custom Validators:** Form validation includes reusable validation logic for dates, names, and available places.
- **Lazy Loading:** Application pages are loaded through Angular Router lazy imports.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Angular CLI (optional, as the project includes Angular CLI locally)

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd eventhub
```

Install dependencies:

```bash
npm install
```

### Run the Application

Start the Angular development server:

```bash
npm start
```

Open your browser at:

```text
http://localhost:4200/
```

### Production Build

To generate a production build:

```bash
npm run build
```

### Run Tests

Execute the project's test suite:

```bash
npm test
```

## Project Status

**Version:** 1.0.0 (planned)

EventHub is being prepared for its first stable release.

## Future Improvements

Potential improvements include:

- Backend integration and persistent data storage.
- More advanced authentication.
- Improved event management capabilities.
- Additional automated tests.
- Further UI/UX improvements.

## Author

**Ismail Gouia**

GitHub: [Your GitHub Profile](https://github.com/ismailgouia/eventhub.git)

---

_EventHub — Discover, participate, and manage events._
