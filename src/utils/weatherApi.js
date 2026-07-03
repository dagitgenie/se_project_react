import { coordinates, APIkey } from "./constants";

export function getWeatherCondition(temperature) {
  if (temperature >= 86) {
    return "hot";
  } else if (temperature >= 66) {
    return "warm";
  } else {
    return "cold";
  }
}

function parseWeatherData(data) {
  const temperatureF = Math.round(data.main.temp);
  const temperatureC = Math.round(((temperatureF - 32) * 5) / 9);

  const currentTime = Date.now() / 1000;
  const isDay = currentTime > data.sys.sunrise && currentTime < data.sys.sunset;

  return {
    city: data.name,
    temperature: {
      F: temperatureF,
      C: temperatureC,
    },
    type: getWeatherCondition(temperatureF),
    condition: data.weather[0].main.toLowerCase(),
    isDay,
  };
}

export function getWeatherData() {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${coordinates.latitude}&lon=${coordinates.longitude}&units=imperial&appid=${APIkey}`,
  )
    .then((res) => {
      return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
    })
    .then((data) => parseWeatherData(data));
}
