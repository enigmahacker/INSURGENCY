# HealAura

## Overview
The HealAura is a comprehensive application designed to facilitate the search for hospitals, view available beds and rooms, manage bookings, and plan budgets. The application features a frontend built with React and a backend powered by Node.js and Express, ensuring a seamless user experience with real-time data updates.

## Features
- **Search Hospitals**: Users can search for hospitals based on various criteria.
- **View Available Beds and Rooms**: Detailed information about available beds and rooms in selected hospitals.
- **Booking Functionality**: Users can book rooms in hospitals directly through the application.
- **Budget Planner**: A tool to help users plan their budget for hospital stays.
- **Real-Time Data**: Live updates on hospital statuses and availability.

## Project Structure
The project is organized into the following main directories:

- **frontend**: Contains the React application.
  - **public**: Static files, including the main HTML file.
  - **src**: Source code for the React application, including components, pages, services, and styles.
  
- **backend**: Contains the Node.js application.
  - **src**: Source code for the backend, including controllers, routes, models, services, and real-time functionality.
  
- **infra**: Infrastructure files for Docker setup.
  
- **scripts**: Scripts for database seeding and other utilities.

## Getting Started

### Prerequisites
- Node.js
- npm or yarn
- Docker (for infrastructure)

### Installation

1. Clone the repository:
   ```
   git clone <https://github.com/enigmahacker/Technologia_Club_Project_INSURGENCY.git>
   cd hospital-booking-workspace
   ```

2. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

3. Install dependencies for the backend:
   ```
   cd backend
   npm install
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

### Running the Application

- To start the frontend:
  ```
  cd frontend
  npm start
  ```

- To start the backend:
  ```
  cd backend
  npm start
  ```

- To run the application using Docker:
  ```
  cd infra
  docker-compose up
  ```

## Usage
Once the application is running, users can access the frontend through their web browser, where they can search for hospitals, view details, make bookings, and plan their budgets.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.
