const weather = [
  { city_name: "Dhaka",        temp: 32, humidity: 78, weather_condition: "sunny",  wind_speed: 12 },
  { city_name: "Faridpur",     temp: 31, humidity: 80, weather_condition: "cloudy", wind_speed: 10 },
  { city_name: "Gazipur",      temp: 33, humidity: 75, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Gopalganj",    temp: 30, humidity: 82, weather_condition: "rainy",  wind_speed: 15 },
  { city_name: "Kishoreganj",  temp: 29, humidity: 85, weather_condition: "rainy",  wind_speed: 18 },
  { city_name: "Madaripur",    temp: 31, humidity: 79, weather_condition: "cloudy", wind_speed: 11 },
  { city_name: "Manikganj",    temp: 30, humidity: 77, weather_condition: "sunny",  wind_speed: 9  },
  { city_name: "Munshiganj",   temp: 32, humidity: 76, weather_condition: "sunny",  wind_speed: 10 },
  { city_name: "Narayanganj",  temp: 33, humidity: 74, weather_condition: "sunny",  wind_speed: 13 },
  { city_name: "Narsingdi",    temp: 31, humidity: 80, weather_condition: "cloudy", wind_speed: 12 },
  { city_name: "Rajbari",      temp: 30, humidity: 81, weather_condition: "rainy",  wind_speed: 16 },
  { city_name: "Shariatpur",   temp: 29, humidity: 83, weather_condition: "rainy",  wind_speed: 14 },
  { city_name: "Tangail",      temp: 30, humidity: 80, weather_condition: "sunny",  wind_speed: 10 },

  { city_name: "Chittagong",   temp: 28, humidity: 88, weather_condition: "rainy",  wind_speed: 22 },
  { city_name: "Bandarban",    temp: 26, humidity: 92, weather_condition: "rainy",  wind_speed: 20 },
  { city_name: "Brahmanbaria", temp: 31, humidity: 78, weather_condition: "cloudy", wind_speed: 11 },
  { city_name: "Chandpur",     temp: 30, humidity: 80, weather_condition: "cloudy", wind_speed: 12 },
  { city_name: "Comilla",      temp: 31, humidity: 79, weather_condition: "sunny",  wind_speed: 10 },
  { city_name: "Cox's Bazar",  temp: 27, humidity: 90, weather_condition: "rainy",  wind_speed: 25 },
  { city_name: "Feni",         temp: 29, humidity: 85, weather_condition: "rainy",  wind_speed: 18 },
  { city_name: "Khagrachhari", temp: 27, humidity: 91, weather_condition: "rainy",  wind_speed: 19 },
  { city_name: "Lakshmipur",   temp: 30, humidity: 83, weather_condition: "cloudy", wind_speed: 13 },
  { city_name: "Noakhali",     temp: 29, humidity: 86, weather_condition: "rainy",  wind_speed: 20 },
  { city_name: "Rangamati",    temp: 26, humidity: 93, weather_condition: "rainy",  wind_speed: 17 },

  { city_name: "Rajshahi",     temp: 35, humidity: 55, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Bogura",       temp: 33, humidity: 60, weather_condition: "sunny",  wind_speed: 9  },
  { city_name: "Chapainawabganj", temp: 36, humidity: 50, weather_condition: "sunny", wind_speed: 7 },
  { city_name: "Joypurhat",    temp: 32, humidity: 62, weather_condition: "cloudy", wind_speed: 10 },
  { city_name: "Naogaon",      temp: 33, humidity: 58, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Natore",       temp: 34, humidity: 56, weather_condition: "sunny",  wind_speed: 9  },
  { city_name: "Pabna",        temp: 33, humidity: 61, weather_condition: "cloudy", wind_speed: 11 },
  { city_name: "Sirajganj",    temp: 32, humidity: 63, weather_condition: "cloudy", wind_speed: 12 },

  { city_name: "Khulna",       temp: 31, humidity: 82, weather_condition: "cloudy", wind_speed: 14 },
  { city_name: "Bagerhat",     temp: 30, humidity: 85, weather_condition: "rainy",  wind_speed: 16 },
  { city_name: "Chuadanga",    temp: 34, humidity: 60, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Jessore",      temp: 33, humidity: 63, weather_condition: "sunny",  wind_speed: 9  },
  { city_name: "Jhenaidah",    temp: 34, humidity: 61, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Kushtia",      temp: 34, humidity: 59, weather_condition: "sunny",  wind_speed: 7  },
  { city_name: "Magura",       temp: 33, humidity: 64, weather_condition: "cloudy", wind_speed: 10 },
  { city_name: "Meherpur",     temp: 35, humidity: 57, weather_condition: "sunny",  wind_speed: 8  },
  { city_name: "Narail",       temp: 31, humidity: 80, weather_condition: "cloudy", wind_speed: 13 },
  { city_name: "Satkhira",     temp: 30, humidity: 84, weather_condition: "rainy",  wind_speed: 17 },

  { city_name: "Barisal",      temp: 29, humidity: 87, weather_condition: "rainy",  wind_speed: 19 },
  { city_name: "Barguna",      temp: 28, humidity: 89, weather_condition: "rainy",  wind_speed: 22 },
  { city_name: "Bhola",        temp: 29, humidity: 88, weather_condition: "rainy",  wind_speed: 21 },
  { city_name: "Jhalokati",    temp: 29, humidity: 86, weather_condition: "rainy",  wind_speed: 18 },
  { city_name: "Patuakhali",   temp: 28, humidity: 90, weather_condition: "rainy",  wind_speed: 23 },
  { city_name: "Pirojpur",     temp: 30, humidity: 85, weather_condition: "cloudy", wind_speed: 16 },

  { city_name: "Sylhet",       temp: 27, humidity: 91, weather_condition: "rainy",  wind_speed: 20 },
  { city_name: "Habiganj",     temp: 28, humidity: 88, weather_condition: "rainy",  wind_speed: 17 },
  { city_name: "Moulvibazar",  temp: 26, humidity: 93, weather_condition: "rainy",  wind_speed: 19 },
  { city_name: "Sunamganj",    temp: 27, humidity: 92, weather_condition: "rainy",  wind_speed: 21 },

  { city_name: "Mymensingh",   temp: 30, humidity: 82, weather_condition: "cloudy", wind_speed: 13 },
  { city_name: "Jamalpur",     temp: 31, humidity: 79, weather_condition: "cloudy", wind_speed: 11 },
  { city_name: "Netrokona",    temp: 29, humidity: 84, weather_condition: "rainy",  wind_speed: 16 },
  { city_name: "Sherpur",      temp: 30, humidity: 81, weather_condition: "cloudy", wind_speed: 12 },

  { city_name: "Rangpur",      temp: 28, humidity: 76, weather_condition: "cloudy", wind_speed: 14 },
  { city_name: "Dinajpur",     temp: 29, humidity: 72, weather_condition: "sunny",  wind_speed: 10 },
  { city_name: "Gaibandha",    temp: 30, humidity: 75, weather_condition: "cloudy", wind_speed: 13 },
  { city_name: "Kurigram",     temp: 29, humidity: 78, weather_condition: "rainy",  wind_speed: 17 },
  { city_name: "Lalmonirhat",  temp: 28, humidity: 77, weather_condition: "cloudy", wind_speed: 15 },
  { city_name: "Nilphamari",   temp: 27, humidity: 80, weather_condition: "rainy",  wind_speed: 16 },
  { city_name: "Panchagarh",   temp: 26, humidity: 82, weather_condition: "rainy",  wind_speed: 18 },
  { city_name: "Thakurgaon",   temp: 27, humidity: 79, weather_condition: "cloudy", wind_speed: 14 },
];

// console.log(weather[0].temp);
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const value = document.getElementById("searchBox").value.toLowerCase();
  let input = document.getElementById("searchBox");
  const weatherData = loading();
  let result = weather.filter((item) =>
    item.city_name.toLowerCase().includes(value),
  );
  if (value.length > 0 && result.length > 0) {
    localStorage.setItem("weatherData", JSON.stringify(result));
    loading();
    displayWeather();
    input.value = "";
    const heading = document.querySelector("#nFound");
    heading.innerHTML = "";
  } 
  //else if (value.length == 0 && weatherData.length > 0) {
    // loading();
    // displayWeather();
  //} 
  else {
    // displayWeather();
    const ul = document.querySelector("#list");
    ul.innerHTML = "";
    const heading = document.querySelector("#nFound");
    heading.innerHTML = `You search blank data or invalid city !`;
    input.value = "";
    
  }
  // console.log(value);
});

let weatherData = [];
let loading = function loadData() {
  const weatherData = localStorage.getItem("weatherData");
  if (weatherData !== null) {
    return JSON.parse(weatherData);
  }
  return [];
}
function displayWeather() {
  const weatherData = loading();
  const ul = document.querySelector("#list");

  let html = "";
  weatherData.map((item) => {
    html += `
            <li><strong>City : </strong>${item.city_name}</li>
            <li><strong>Temp : </strong>${item.temp} °C</li>
            <li><strong>wind-speed : </strong>${item.wind_speed} km/h</li>
            <li><strong>Condition : </strong>${item.weather_condition}</li>
            <li><strong>Humidity : </strong>${item.humidity}%</li>
            `;
              let condition = item.weather_condition;
              let card = document.querySelector(".card-2");

              if(condition === "sunny"){
                card.style.backgroundColor = "#EF9F27";
              }else if(condition == "rainy"){
              card.style.backgroundColor = "#0C447C" ;            

              }else if(condition == "cloudy"){
                  card.style.backgroundColor = "#5F5E5A" ;
              }
              else{
                card.style.backgroundColor = "#AE2448" ;
              }
  });
  ul.innerHTML = html;

}
loading();
 displayWeather();
