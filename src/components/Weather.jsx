import React, { useState } from 'react'
import axios from 'axios'

const weather = () => {
  const[city,setcity]=useState("")
  const[weather,setweather]=useState("")
  const[temp,settemp]=useState("")
  const[desc,setdesc]=useState("")
  function handleCity(evt)
  {
    setcity(evt.target.value)
  }

  function getweather()
  {
    var weatherData= axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f1c4c3e547a1cf035bbf0bed491302e4`)
    weatherData.then(function(success){
      console.log(success.data)
      setweather(success.data.weather[0].main)
      setdesc(success.data.weather[0].description)
      settemp(success.data.main.temp)
    })
  }
  return (
    
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-400 to-blue-900 font-sans ">
        <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md text-gray-800">
          <h1 className="text-2xl font-bold mb-4 text-center">Weather App</h1>
          <h3 className='font-semibold p-4'>Get Weather Report of Your Area</h3>
          <input onChange={handleCity} className="w-full p-3 border border-gray-400 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter city name" type="text"/>
          <button onClick={getweather} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200">Get Weather</button>
          
          <div className='mt-2'>
            <p><b>Weather:{weather}</b></p>
            <p><b>Temperature:{temp}</b></p>
            <p><b>Description:{desc}</b></p>
          </div>
          
          
          </div>
          </div>
    
    
   
  )
}

export default weather