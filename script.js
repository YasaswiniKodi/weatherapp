 async function getWeather() {
    const location = document.getElementById("locationInput").value;

    if (location === "") {
        alert("Please enter a location");
        return;
    }

    const apiKey = "ee03e7a41d164647b2b90038262704";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            alert("Location not found!");
            return;
        }

        document.getElementById("city").innerText = data.location.name + ", " + data.location.country;
        document.getElementById("temp").innerText = "Temperature: " + data.current.temp_c + "°C";
        document.getElementById("condition").innerText = "Condition: " + data.current.condition.text;

    } catch (error) {
        alert("Error fetching data");
        console.log(error);
    }
}