# 🌤️ Weather App

A simple React app that shows the current weather for any city, using the [WeatherAPI.com](https://www.weatherapi.com/) API.

**Live demo:** https://weatherapp-66fe3.web.app

## Features

- Search any city and see its current temperature (°C) and humidity
- Shows the matched city and country
- Friendly error message when a city isn't found or the request fails
- Animated gradient background with floating clouds

## Tech Stack

- React 19 (Create React App)
- WeatherAPI.com REST API
- CSS animations
- Firebase Hosting

## Getting Started

```bash
git clone https://github.com/parthpatel23/weatherapp.git
cd weatherapp
npm install
```

Create a `.env` file in the project root (see `.env.example`) with your free WeatherAPI.com key:

```
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

Then run:

```bash
npm start
```

The app opens at http://localhost:3000.

## Build & Deploy

```bash
npm run build
firebase deploy
```

## Author

**Parth Patel** — Full-Stack Developer
Portfolio: https://parthpatel23.github.io · GitHub: [@parthpatel23](https://github.com/parthpatel23)
