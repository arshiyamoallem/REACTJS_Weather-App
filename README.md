# Weather App (React)

A React-based weather app that fetches and displays real-time weather data for any city using the WeatherAPI.com API. This project was first built in vanilla JavaScript and then converted to React as part of a learning journey.

## Features

- Search weather by city name
- Displays temperature in both Celsius and Fahrenheit
- Shows weather condition description
- Shows humidity percentage
- Clean, responsive UI with a glassmorphism card design

## Tech Stack

- React (Vite)
- JavaScript (ES6+)
- CSS
- WeatherAPI.com

## Files

- `src/App.jsx` — main React component with state and fetch logic
- `src/App.css` — styling and layout
- `src/main.jsx` — React entry point
- `.env` — API key (gitignored)

## How to Use

1. Clone the repo
2. Create a `.env` file in the root with your API key:
```
VITE_API_KEY=your_api_key_here
```
3. Install dependencies:
```bash
npm install
```
4. Run the app:
```bash
npm run dev
```
5. Open `http://localhost:5173` in your browser
6. Type a city name and click Search

## API

This app uses the [WeatherAPI.com](https://www.weatherapi.com/) free tier API. You will need your own API key.

## What I Learned

- Setting up a React project with Vite
- Using `useState` to manage component state
- Using `fetch()` inside a React component
- Conditionally rendering JSX with `{weather && (...)}`
- Handling environment variables with `import.meta.env`
- Converting a vanilla JS project to React

## Possible Improvements

- Add weather icons from the API response
- Add a 7-day forecast
- Add geolocation to detect the user's current city automatically
- Add error handling for invalid city names
- Add loading state while fetching data