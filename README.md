# Enable Good

**Enable Good** is a web application designed to connect **non-governmental organizations (NGOs)** with **companies** that are interested in social responsibility and collaboration.  
The platform helps build partnerships and create opportunities for positive community impact.

## Project Overview

This project was developed using **React** and **TypeScript**.  
It includes two main sections:

- **Public section** – accessible to all users, showing general information and public NGO/company data.
- **Private section** – available only to **logged-in users**, allowing them to manage profiles and connections.

The **NGO section** allows organizations to:

- Create and edit their NGO profile
- View and connect with companies
- Share and promote their projects and initiatives

## Data Storage

All data is stored **locally** in a file named `db.json`, which acts as a mock database for development and testing.  
This setup allows the app to simulate API calls and dynamic content without using an external server or cloud service.

## Technologies Used

- **React** – for building the user interface
- **TypeScript** – for type-safe and scalable code
- **Vite** – for fast development and build process
- **Node.js** – to run the local server and handle backend simulation

## How to Run the Project

Follow the steps below to start the application locally:

1. **Clone the repository**

   ```bash
   git clone <repository_url>
   ```

2. **Install dependencies**

   ```
   npm install
   ```

3. **Start the local server**

   Make sure the local server that handles the db.json data is running.

   Open new terminal for this command:

   ```
   npm start
   ```

4. **Open in your browser**

   Open new terminal for this command:

   ```
   npm run dev
   ```

## Authentication

The app includes a simple authentication system:

**Logged-in users** can access private pages (e.g., NGO dashboard, company collaborations).

**Public users** can only view general, non-restricted content.

## Author

Marija Angjelevska
