import React, { useState } from 'react';
import axios from 'axios';

const StylishWeatherUI = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("Clear");
  const [temp, setTemp] = useState("302.19"); 
  const [desc, setDesc] = useState("Clear sky");
  const [name, setName] = useState("Chennai");

  function handleCity(evt){
    setCity(evt.target.value);
  }

  function getWeather(){
    var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7fe71e6bb1a9d717905e6c121d28f9fd`)

    weatherData.then(function(success){
        console.log(success.data);
        setWeather(success.data.weather[0].main);
        setTemp(success.data.main.temp);
        setDesc(success.data.weather[0].description);
        setName(success.data.name);
    })
  }
  return (
    <div className="bg-gradient-to-br from-cyan-400 to-blue-700 min-h-screen flex items-center justify-center p-4 font-poppins">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 p-8 text-white">
        
        <h1 className="text-2xl font-bold mb-1 text-center">Weather Report</h1>
        <p className="text-white/80 text-center mb-8">Get the latest forecast for your city</p>

        <form className="flex items-center mb-8">
          <input
            type="text"
            placeholder="e.g. India"
            value={city}
            onChange={handleCity}
            className="w-full bg-transparent border-b-2 border-white/50 text-white placeholder-white/70 text-lg px-2 py-1 focus:outline-none focus:border-white transition-colors"
          />
          <button onClick={getWeather} type="button" className="ml-4 p-3 bg-white/30 rounded-full hover:bg-white/40 transition-colors focus:outline-none">

            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        <div className="text-center">

          <div className="flex flex-col items-center">

            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-2 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-6xl font-bold">{temp}°F</p>
          </div>
          
          <hr className="border-white/30 my-6" />

          <div className="text-left space-y-2">
            <p className="flex justify-between">
              <span className="font-medium text-white/90">Weather: </span>
              <span className="font-semibold">{weather}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium text-white/90">Temperature:</span>
              <span className="font-semibold">{temp}°F</span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium text-white/90">Description:</span>
              <span className="font-semibold">{desc}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StylishWeatherUI;