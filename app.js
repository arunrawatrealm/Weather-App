const container = document.querySelector('.container');
const search = document.querySelector('.search-box');
const weatherBox = document.querySelector('.weather-box');
const weatherDetails = document.querySelector('.weather-detail')

search.addEventListener('click', () => {
    const APIkey = '364d5380cc92b8f50408ba001ca0f25c';
    const city = document.querySelector('.search-box input').value;

    if (city === '')
        return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIkey}`)
        .then(response => response.json())
        .then(json => {
            const image = weatherBox.querySelector('img');
            const temperature = weatherBox.querySelector('.temperature');
            const description = weatherBox.querySelector('.description');
            const humidity = weatherDetails.querySelector('.humidity span');
            const wind = weatherDetails.querySelector('.wind span');

            switch (json.weather[0].main) {
                case 'Clear':
                    image.src = 'images/sunny.png';
                    break;
                case 'Rain':
                    image.src = 'images/rainy-day.png';
                    break;
                case 'Snow':
                    image.src = 'images/snow.png';
                    break;
                case 'Clouds':
                    image.src = 'images/cloudy.png';
                    break;
                case 'Mist':
                case 'Haze':
                    image.src = 'images/foggy.png';
                    break;
                default:
                    image.src = 'images/sunny.png';
                    break;
            }
            temperature.textContent = `${json.main.temp}°C`; // Added backticks for template literals
            description.textContent = json.weather[0].description;
            humidity.textContent = json.main.humidity;
            wind.textContent = json.wind.speed;
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
        });
});
