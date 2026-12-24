import { useState } from "react";
import axios from "axios";
import { MdNightlightRound } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

function App() {
  const [weather, setWeather] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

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
    
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-white text-black dark:bg-sky-950 dark:text-white w-screen h-screen flex flex-col items-center gap-20 ">
        <button onClick={() => setDarkMode(!darkMode)} className="text-3xl mt-10 flex justify-end"> 
          {darkMode ? <MdLightMode /> :<MdNightlightRound  /> }
        </button>
      <h1 className="text-5xl">WEATHER APP</h1>
   
      <form onSubmit={getInput} className="flex items-center gap-4">
        <input type="text" placeholder="Enter city name"  className="py-2 rounded-xl w-max-200 w-min-150 text-center border border-blue-500 px-4"/>
        <button onClick={getWeather} className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600">
          Get Weather
        </button>
      </form>

      {weather && (
        <div className="grid grid-cols-3  gap-4 items-center justify-center">
          <h1 className="w-50 h-50 dark:bg-sky-950 dark:text-white border-2 border-b-blue-700 rounded-3xl text-center ">{weather.temp}</h1>
          <img src={`https:${weather.icon}`} alt="" />
          <p>{weather.humidity}</p>
        </div>
      )}
      </div>
       </div>
    </>
  );
}

export default App;
