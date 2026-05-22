# Box Cricket Booking Project

A full-stack booking application for box cricket grounds, built with React in the frontend and Node/Express + MongoDB in the backend.

## Repository Structure

- `awtproject/` - React frontend application
- `awtprojectbackend/` - Node/Express backend server

## Project Overview

This project allows users to:

- browse available grounds and court types
- select a date, start time, and duration
- submit booking requests with contact details
- receive booking confirmation emails
- view and manage bookings from an admin dashboard

## Key Features

- **React frontend** using `react-router-dom` to navigate between Home, Booking, and Admin pages
- **Admin access** via secret shortcut: `Ctrl + Shift + A`
- **Admin passcode**: `isc`
- **MongoDB backend** to store booking records
- **Email notifications** sent from the backend via `nodemailer`
- **Booking status updates** using PATCH requests
- **Ground availability and maintenance display** stored via `localStorage`
- **Conflict detection** for overlapping confirmed bookings

## Frontend Details

The frontend lives in `awtproject/` and includes:

- `src/App.js` - Configures routes for `/`, `/booking`, and `/adminpage`
- `src/Components/homepage.js` - Landing page with ground cards and booking buttons
- `src/Components/booking.js` - Booking form, price calculation, and availability checking
- `src/Components/adminpage.js` - Admin dashboard for viewing and updating booking statuses
- `src/Components/secretadminshortcut.js` - Hidden keyboard shortcut to open the admin page

## Backend Details

The backend lives in `awtprojectbackend/` and includes:

- `server.js` - Express server with MongoDB connection
- Booking model stored in collection `booking_data`
- REST API endpoints:
  - `POST /api/bookings` - create a new booking
  - `GET /api/bookings` - fetch all bookings
  - `PATCH /api/bookings/:id` - update booking status

The backend sends email confirmations for new bookings and status changes.

## Setup Instructions

### 1. Install dependencies

```bash
cd awtproject
npm install

cd ../awtprojectbackend
npm install
```

### 2. Configure backend email and database

The current backend configuration in `awtprojectbackend/server.js` uses Gmail credentials directly in the source. For production use:

- replace the hardcoded email and password with environment variables
- use a Gmail app password or another secure SMTP provider
- ensure MongoDB is running locally or update the connection URI

```js
mongoose.connect("mongodb://localhost:27017/booking_db", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
```

### 3. Start the backend server

```bash
cd awtprojectbackend
npm start
```

### 4. Start the frontend app

```bash
cd ../awtproject
npm start
```

### 5. Access the app

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api/bookings`

## Admin Access

- Open the app in your browser
- Press `Ctrl + Shift + A`
- Enter the passcode: `isc`

## Important Notes

- The admin page currently loads ground data from `localStorage` under the key `groundsData`.
- Backend email credentials are stored in plain text in `awtprojectbackend/server.js`; update this before deploying.
- The backend must be running for booking creation and admin status updates to work.

## Troubleshooting

- If bookings do not appear, verify that MongoDB is running and reachable at `mongodb://localhost:27017/booking_db`
- If email fails to send, confirm SMTP credentials and allow the chosen email service for external SMTP use
- For router-based navigation, ensure the frontend is served from a compatible environment with React Router v7

## License

This repository does not currently specify a license.
