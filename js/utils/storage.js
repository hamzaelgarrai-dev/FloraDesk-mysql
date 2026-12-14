const CITY_KEY = "weather-city";

export const saveCity = (placeId , name) =>{
    try {
        localStorage.setItem(CITY_KEY , JSON.stringify({placeId , name}));
    } catch (error) {
        console.error(error);
    }
}

export const getSavedCity = () =>{
    try {
        return JSON.parse(localStorage.getItem(CITY_KEY))
    } catch (error) {
        return null;
    }
}