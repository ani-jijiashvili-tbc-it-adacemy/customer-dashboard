# Customer Dashboard

Angular app for a customer dashboard that pulls data from two mock microservices — a user profile service and an order history service — and shows them together on one page. Main focus was making it resilient, so if one service breaks the other still works fine.

## Stack

- Angular 22, standalone components, signals
- NgRx for state management
- Reactive Forms for search
- SCSS with BEM
- TypeScript strict mode
- Vitest for tests

## How to run

```bash
npm install
ng serve
```

Go to `http://localhost:4200/`.

## Structure

Feature-based, roughly:

- `core/` — interceptors, config, models used across the app
- `shared/` — reusable UI (skeleton, message, pagination) and shared styles
- `features/customer-dashboard/`
  - `containers/dashboard/` — smart component, has all the logic
  - `components/` — dumb components, only signal inputs/outputs, no logic inside
  - `store/` — actions, effects, reducer, selectors
  - `services/` — one service per microservice
  - `utils/` — mapping and filtering helpers for orders

### How data flows

Dashboard dispatches `loadDashboard` when it loads.Two effects listen for that action, each calls its own service. Success/failure gets mapped to separate actiions for profile and orders, reducer updates state, selectors expose it as signals to the component.

Orders are also sorted by date, newest first, since that's the more natural way to show "recent orders".

### Why profile and orders have separate loading/error state

This was the main point of the task — if one microservice goes down, the rest of the app should still work. So instead of one loading flag for everything, profile and orders each track their own loading/error. If orders fails, profile still shows up fine, and vice versa.There's also a retry button on the error message.

### Search

Uses a FormControl.Before the search term gets dispatched, it goes through a sanitize function that strips `<` and `>` characters and cuts it off at 50 characters — basic protection against someone typing a script tag in there.

### Responsive

Desktop uses a grid layout, profile on the side, orders taking up the rest.Below 768px it collapses into one column. The order table turns into stacked cards on mobile with labels next to each value, since a 5-column table doesn't fit on a phone screen.

## Running tests

```bash
npx vitest run
```

or to watch while developing:

```bash
npx vitest
```

Tests cover:

- `map-orders.spec.ts` — mapping raw order data (including broken/missing fields from the mock JSON) and sorting by date, newest first
- `filter-orders.spec.ts` — search filtering
- `sanitize-search-input.spec.ts` — XSS stripping
- `order-search.spec.ts` — form behavior and emitting sanitized values
- `customer-dashboard.reducer.spec.ts` — partial failure handling, pagination reset on search
- `dashboard.spec.ts` — dispatching actions from the container, pagination slicing

Task only asked for tests on one critical component or util, but I added a few more since they cover the parts that actually matter most here — the data transformation (mock data has some broken fields), the XSS sanitization, and the reducer logic that handles partial failures, which is really the core of this whole task.

## The 3 questions from the task

1. Question:Architecture & Networking
   When migrating from a unified monolithic API to multiple distributed microservices, you
   may encounter CORS (Cross-Origin Resource Sharing) restrictions. How would you
   address this on the frontend, or how would you collaborate with the backend infrastructure
   team to resolve it?

1. Answer: I'd start by checking what headers each service is actually returning — usually the fix is just making sure Access-Control-Allow-Origin and the preflight OPTIONS handling are set up right on each microservice. If I don't have access to change that myself, I'd loop in whoever owns those services and walk through exactly which origins need to be allowed. For local development I'd set up a proxy in the Angular CLI config so I'm not blocked by it while building. Once things are actually deployed, putting an API gateway in front of all the microservices tends to be the cleanest long-term fix, since the frontend ends up only talking to one origin either way.

2. Question:Performance Optimization
   In a microservices ecosystem, response times can vary between services. If the 'Order
   History Service' is significantly slower than the 'User Profile Service', what frontend
   rendering strategies or patterns would you employ to prevent the entire dashboard from
   being blocked while waiting for the slower service?

2. Answer: The key is not letting one slow request hold up everything else. I'd fetch both in parallel and render each section the moment its own data comes back, instead of waiting for both before showing anything — that's basically how this dashboard works, profile and orders each go through their own effect. Each section gets its own skeleton so there's visible feedback while it's loading. I'd also put a timeout on the slower requests, so if something really hangs it fails gracefully instead of leaving the page stuck.

3. Question:Security
   What best practices and mechanisms would you implement on the frontend to securely
   store, manage, and attach authentication credentials (such as JWTs) when making
   requests to multiple, separate microservices?

3. Answer: I'd keep the token in memory rather than localStorage, since localStorage is exposed to anything that can run a script on the page. An interceptor would handle attaching it to every outgoing request, so that logic lives in one place instead of being repeated per service. For refresh, I'd use a refresh token stored in an HttpOnly cookie, with the interceptor catching 401 responses and retrying once it gets a fresh token. Since we're talking to several microservices here, in practice there'd usually be one shared identity provider or gateway issuing a token that's valid across all of them, rather than each service handling its own login separately.
