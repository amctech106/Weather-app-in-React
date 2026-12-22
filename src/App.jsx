import { useState } from "react";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState(null);
  const getInput = async (evt) => {
    evt.preventDefault();
    const city = evt.target[0].value;

    const response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`,
    );

    setWeather({
      temp: response.data.current.temp_c,
      wind: response.data.current.wind_kph,
      humidity: response.data.current.humidity,
      condition: response.data.current.condition.text,
      icon: response.data.current.condition.icon,
    });
  };
  const getWeather = (evt) => {
    {
      getInput;
    }
  };
  
  return (
    <>
      <form onSubmit={getInput}>
        <input type="text" />
        <button onClick={getWeather}>Get Weather</button>
      </form>

      {weather && (
        <div>
          <h1>{weather.temp}</h1>
          <img src={`https:${weather.icon}`} alt="" />
          <p>{weather.humidity}</p>
        </div>
      )}
    </>
  );
}

export default App;
