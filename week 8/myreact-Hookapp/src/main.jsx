import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WeatherMoodWidget from './WeatherMoodWidget'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>My Mood Weather Widget</h1>
    <div className="widgets">
      <WeatherMoodWidget weather="Sunny" />
      <WeatherMoodWidget weather="Rainy" />
      <WeatherMoodWidget weather="Cloudy" />
    </div>
  </StrictMode>
)