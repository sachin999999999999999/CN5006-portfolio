import { useState, useEffect } from "react";
import sunny from "./sunny.jpeg";
import rainy from "./rainney.jpeg";
import cloudy from "./cloudy.jpeg";

const weatherData = {
  Sunny: { image: sunny, mood: "Happy" },
  Rainy: { image: rainy, mood: "Calm" },
  Cloudy: { image: cloudy, mood: "Relaxed" },
};

function WeatherMoodWidget({ weather }) {
  const [info, setInfo] = useState(weatherData.Sunny);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setInfo(weatherData[weather] || weatherData.Sunny);
  }, [weather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="widget-card">
      <h2>{weather} Weather</h2>
      <img src={info.image} alt={weather} />
      <h3 className="mood">Mood: {info.mood}</h3>
      <button type="button" onClick={handleClick}>
        I feel this way ({count})
      </button>
    </div>
  );
}

export default WeatherMoodWidget;