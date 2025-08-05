# Blog App with Next.js & Redux Toolkit

A simple blog application built using **Next.js**, **Redux Toolkit**, and **Redux Persist** with basic authentication and admin functionality.

## Features

- User registration and login
- Admin and regular user roles
- Create, edit, and delete posts
- Like and dislike posts and comments
- Add comments to posts
- Comment pagination (3 per page)
- Clean UI using Tailwind CSS
- State persistence using Redux Persist
- Route protection for authenticated pages

---

## Tech Stack

- [Next.js]
- [Redux Toolkit]
- [Redux Persist]
- [React Hook Form]
- [Tailwind CSS] -[React Icons]
- [TypeScript]

## User Roles

- If the registered email is `admin@mohamed.com`, the user will be assigned the `admin` role.
- Any other email will be registered as a regular `user`.

### Admin Capabilities

- Admin can edit or delete **any post**, even if they are not the author.

## Redux Persist

State like `currentUser` and the list of `users` is stored automatically in `localStorage` using **Redux Persist**.

# Install dependencies

npm install

# Run the dev server

npm run dev

# Build the app for production

npm run build

# Start production server

npm start
