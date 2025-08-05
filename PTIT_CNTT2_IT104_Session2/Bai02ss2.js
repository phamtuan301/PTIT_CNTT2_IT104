function greetingWithWeather(name, weather) {
    if (weather === "sunny") {
        return `Chào ${name}, hôm nay trời nắng!`;
    }else if (weather === "rainy") {
        return `Chào ${name}, hôm nay trời mưa!`;
    }else if (weather === "cloudy") {
        return `Chào ${name}, hôm nay trời nhiều mây!`;
    }
}
console.log(greetingWithWeather("Nguyen An", "sunny"));
console.log(greetingWithWeather("Le Nam", "rainy"));
console.log(greetingWithWeather("Tran Tam", "cloudy"));