const search = document.getElementById('search');
const city = document.getElementById('city');

search.addEventListener('click', async () => {
    // 1. get city value from input
    const cityName = city.value;
    
    // 2. fetch from API URL with that city

    const response = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=9de98affe55e94409bfb136482403171&units=metric`);
    
    // 3. convert response to json
    const data = await response.json();

    // 4. console.log the data first
    console.log(data);
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temp').textContent = data.main.temp + '°C';
    document.getElementById('description').textContent = data.weather[0].description;

});