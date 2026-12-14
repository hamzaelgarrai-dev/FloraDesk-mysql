import {WEATHER_API_KEY} from "../../config.js"

export const getWeatherData = async (city) =>{

    const params = new URLSearchParams({
        place_id : city ,
        sections : "current,hourly,alerts",
        language : "en",
        units : "ca",
        key : WEATHER_API_KEY
    });

    const response = await fetch(`https://www.meteosource.com/api/v1/free/point?${params}`);

    if(!response.ok){
         throw new Error("Error while Fetching Weather");
        }
        
        return await response.json();

}

export const findPlace = async (text) => {
  const params = new URLSearchParams({
    text,
    language: "en",
    key: WEATHER_API_KEY,
  });

  const response = await fetch(`https://www.meteosource.com/api/v1/free/find_places?${params}`);

  if (!response.ok) {
    throw new Error("Error while searching the city");
  }

  const places = await response.json();

  if (places.length === 0) {
    throw new Error(`City "${text}" not found`);
  }

  return places[0]; 
};

