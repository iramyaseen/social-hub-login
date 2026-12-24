# Social Hub Company — Responsive Login Page

Front-end assessment submission for **Social Hub Company**. This project is a clean, accessible, and fully responsive login experience with client-side validation, a demo authentication flow, and optional bonus features.

**Candidate:** Iram Yasin  
**Stack:** React, TypeScript, Vite, CSS, Vitest

## Features

Required:

- Professional login screen with a branded layout
- Email and password fields with labels and placeholders
- Show / hide password control
- Remember me checkbox and forgot password flow
- Validation for required fields and email format
- Inline error messages next to the relevant fields
- Login button with a loading state
- Demo success state after a valid sign-in
- Responsive layout for mobile, tablet, and desktop
- Accessible labels, focus states, and keyboard-friendly controls

Bonus:

- Dark / light mode toggle with saved preference
- Subtle brand illustration on larger screens
- Unit and form tests for validation and login behaviour
- Mock API endpoints for login and password reset, including success and failure responses

## Demo credentials

```text
Email:    demo@socialhub.com
Password: SocialHub@2026
```

Any other combination returns a clear authentication error from the mock API.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
cd social-hub-login
npm install
npm run dev
```

Open the local URL shown in the terminal, usually [http://localhost:5173](http://localhost:5173).

Other useful commands:

```bash
npm test
npm run build
npm run preview
```

`npm run preview` also serves the mock API, so login still works after a production build.

## Project structure

```text
social-hub-login/
  src/
    api/                 Mock API client
    components/          UI pieces for brand, form, dialog, and success state
    hooks/               Theme handling
    utils/               Validation and storage helpers
    App.tsx              Page composition
    index.css            Design tokens and responsive styles
  vite/mockAuthApi.ts    Local /api/login and /api/forgot-password endpoints
  screenshots/           Desktop and mobile captures
```

## Approach

I split the page into small React components, kept validation in a pure utility, and connected the form to Vite mock endpoints so success and failure both travel through `fetch`. The layout is a two-column brand-and-form screen on desktop and a stacked flow on smaller devices. Errors appear beside fields, the submit button exposes a loading state, and remember-me stores only the email address.

This is a front-end demo: there is no real authentication, database, or outbound email. AI tools were used to help scaffold, review, and refine the implementation; the structure, behaviour, and UI decisions were checked against the assessment brief.

## Screenshots

Desktop view:

![Desktop login page](./screenshots/desktop.png)

Mobile view:

![Mobile login page](./screenshots/mobile.png)

## Limitations

- Authentication is mocked for the assessment and is not production-secure.
- Remember me stores the email in `localStorage` only; it does not create a real session.
- Forgot password confirms the request in the UI and does not send email.
