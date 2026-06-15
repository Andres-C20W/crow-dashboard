export function initWeather() {
    function getWeatherIcon(desc) {
        desc = desc.toLowerCase();
        if (desc.includes("sun") || desc.includes("clear")) return "☀️";
        if (desc.includes("cloud")) return "☁️";
        if (desc.includes("rain")) return "🌧️";
        if (desc.includes("storm")) return "⛈️";
        if (desc.includes("snow")) return "❄️";
        return "🌤️";
    }

    fetch("https://wttr.in/Lima?format=j1")
        .then(res => res.json())
        .then(data => {
            const temp = data.current_condition[0].temp_C;
            const desc = data.current_condition[0].weatherDesc[0].value;
            document.getElementById("weather-icon").textContent = getWeatherIcon(desc);
            document.getElementById("weather-desc").textContent = desc;
            document.getElementById("weather-temp").textContent = temp + "°C";
        });
}
