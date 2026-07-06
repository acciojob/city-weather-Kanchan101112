import React, {useState} from "react";
import axios from "axios";

const API_KEY = "ca8f5340569df391940a67aac2959bb6";

function App(){
  const[query, setQuery] = useState("");
  const[weather, setWeather] = useState(null);

const search = (e) => {
   if (e.key === "Enter") {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}`
      )
      .then((response) => {
        setWeather(response.data);
        setQuery("");
      })
      .catch((error) => {
        console.error(error);
      });
  }
};

const kelvinToFahrenheit =(k)=>((k-273.15)*9)/5+32;

return(
  <div className="app">
<input type="text"
className="search"
placeholder="Enter a city"
value={query}
onChange={(e)=>setQuery(e.target.value)}
onKeyDown={search}/>
{weather && (
  <div className="weather">
  <div className="city">{weather.name}</div>
  <div className="temperature">{Math.round(kelvinToFahrenheit(weather.main.temp))}°F
  </div>
  <div className="description">{weather.weather[0].description}</div>
  <div className="icon">
    <img src={`http://openweathermap.org/img/w/${weather.weather[0].icon}.png`}
              alt={weather.weather[0].description} />
              </div>
  </div>
)}
  </div>
);
}
export default App;
