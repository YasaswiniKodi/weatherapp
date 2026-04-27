# 🌤 Simple Weather App

A basic weather application that allows users to **enter a city name** and get the **current temperature** using WeatherAPI.

---

## 🚀 Features

* 🌍 Search weather by city name
* 🌡 Displays current temperature
* ⚡ Fast and simple interface
* 🧑‍💻 Beginner-friendly project

---

## 🛠 Tech Stack

* HTML
* CSS
* JavaScript
* WeatherAPI

---

## 📂 Project Structure

```
weather-app/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## ⚙️ How It Works

1. User enters a city name
2. App sends request to WeatherAPI
3. Displays the current temperature

---

## 🔑 API Setup

This project uses WeatherAPI.

Update your API key in `script.js`:

```javascript
const apiKey = "YOUR_API_KEY";
```

API endpoint used:

```
https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes
```

---

## 📸 Example Usage

* Input: `London`
* Output: `Temperature: 18°C`
