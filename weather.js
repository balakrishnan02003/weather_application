   
    let card = document.querySelector('.card')
    const apiKey = '6f2d7c6d2f86524e0f58ffef35a55cd5'

    async function get_weather_clicked() {
        
        let city = document.querySelector('.city_name').value

        if(city) {
            try {
            // fetch throws error only in the cases like, no internet or DNS issues.
            // It doesn't throws error in the case of HTTP error; like: invalid city name (eg: ewedew), which is 404 error.

            // DNS - Domain Name System.
            // We type in browser: https://openai.com 
            // But browser doesn't actually understand names- It needs IP address like: 104.18.12.123
            // DNS does this transilation.

            // IP Address : Internet Protocol Address (It is basically a unique number that identifies a device on a network)
            // Whenever devices connects to the internet, it's assigned an IP- that's how other systems know where to send data.

            // MAC Address : It's like a permanent physical ID burned into your device's network card by the manufacturer. 
            const weatherData = await getWeatherData(city)
            displayWeatherInfo(weatherData)
            }
            catch(error) {
                console.log(error)
                displayError('Please enter city name')
            }
        }
        else {
            displayError("Please enter city name")
        }
    }

    async function getWeatherData(city) {
        let apiUrl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
        const response = await fetch(apiUrl)
        console.log(response)

        if(!response.ok) {
            throw new Error(`Couldn't fetch Weather Data`)
        }

        return await response.json()


    }

    async function displayWeatherInfo(data) {
        console.log(data)

        const {name:city,
                main: {temp, humidity},
                weather: [{description,id}]} = data

        card.textContent = ''
        card.style.display = 'block'
        const cityDisplay = document.createElement('h1')
        const tempDisplay = document.createElement('p')
        const humidityDisplay = document.createElement('p')
        const descDisplay = document.createElement('p')
        const weatherEmoji = document.createElement('p')

        cityDisplay.textContent = city
        tempDisplay.innerHTML = `${(temp-273.15).toFixed(2)}&deg;C`
        humidityDisplay.textContent = `Humidity: ${humidity}`
        descDisplay.textContent = description
        weatherEmoji.textContent = getWeatherEmoji(id)

        cityDisplay.classList.add('display_city')
        tempDisplay.classList.add('display_temp')
        humidityDisplay.classList.add('display_humidity')
        descDisplay.classList.add('display_desc')
        weatherEmoji.classList.add('weather_emoji')

        card.appendChild(cityDisplay)
        card.appendChild(tempDisplay)
        card.appendChild(humidityDisplay)
        card.appendChild(descDisplay)
        card.appendChild(weatherEmoji)
    
    }

    function getWeatherEmoji(weatherId) {
        switch(true) {
            case (weatherId >=200 && weatherId < 300) : return "⛈️" // Thunderstrom
            case (weatherId >=300 && weatherId < 400) : return "🌧️" // Drizzle
            case (weatherId >=500 && weatherId < 600) : return "🌧️" // Rain
            case (weatherId >=600 && weatherId < 700) : return "❄️" // Snow
            case (weatherId >=700 && weatherId < 800) : return "🌫️" // Atmosphere
            case (weatherId ==800) : return "☀️" // Clear Sky
            case (weatherId >=801 && weatherId < 900) : return "☁️"  // Clouds
            default: return ''
        }
    }
    
    function displayError(msg) {
        card.textContent = ''
        card.style.display = 'block'
        const errorDisplay = document.createElement('p')
        errorDisplay.innerHTML = msg
        errorDisplay.classList.add('error_msg')

        card.appendChild(errorDisplay)

    }