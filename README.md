# Pokémon Explorer Web Application

A modern Pokémon explorer application built with React, TypeScript, and Vite.

## Installation and Setup Guide

### Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js)
- A running Pokemon API backend at http://localhost:8080

### Step 1: Installation

1. Open your terminal/command prompt
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install all dependencies:
   ```bash
   npm install
   ```

### Step 2: Configuration

1. Create a new file named `.env` in the frontend directory
2. Add the following content:
   ```
   VITE_API_URL=http://localhost:8080/api
   ```

### Step 3: Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and visit:
   ```
   http://localhost:3000
   ```

### Step 4: Building for Production

1. Create a production build:
   ```bash
   npm run build
   ```
2. Preview the production build:
   ```bash
   npm run preview
   ```

## Features
- Browse through Pokémon with infinite scrolling
- View detailed information about each Pokémon
- Responsive design for all devices
- Progressive Web App capabilities

## Troubleshooting

If you encounter issues:

1. **Blank Page**
   - Verify the backend server is running
   - Check the API URL in `.env`
   - Look for errors in browser console

2. **Images Not Loading**
   - Check your internet connection
   - Clear browser cache
   - Verify API accessibility

3. **Load More Button Not Working**
   - Check browser console for errors
   - Verify API pagination endpoint

## Available Commands
```bash
# Start development server
npm run dev

# Create production build
npm run build

# Preview production build
npm run preview
```
