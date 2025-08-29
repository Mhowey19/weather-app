const request = require("postman-request");
const geocode = require("./utils/geocode.js");
const forecast = require("./utils/forecast.js");

const weatherURL =
	"http://api.weatherstack.com/current?access_key=41fef99cc90101a72256b43df206adaa&query=37.8267,-122.4233&units=f";

// request({ url: weatherURL, json: true }, (error, response) => {
// 	if (error) {
// 		console.log("Unable to connect to weather service!");
// 	} else if (response.body.error) {
// 		console.log("Unable to find location");
// 	} else {
// 		console.log(
// 			`${response.body.current.weather_descriptions[0]}. It's ${response.body.current.temperature} degrees and there is a ${response.body.current.precip} chance of percipitation`
// 		);
// 	}
// });

// const geocodeURL =
// 	"https://api.mapbox.com/search/geocode/v6/forward?q=Los%20Angeles&access_token=pk.eyJ1IjoibWljaGFlbC1oIiwiYSI6ImNtZXZ5bW53YzAxYWoya29vYzJscTc1dWEifQ.B55lLYh1mK2cIZPl1BVzHQ&limit=1";
// request({ url: geocodeURL, json: true }, (error, response) => {
// 	if (error) {
// 		console.log("Unable to see coordinates");
// 	} else if (response.body.features.length === 0) {
// 		console.log("Invalid coordinates");
// 	} else {
// 		const lat = response.body.features[0].properties.coordinates.latitude;
// 		const long = response.body.features[0].properties.coordinates.longitude;
// 		console.log(lat, long);
// 	}
// });
const address = process.argv[2];
if (!address) {
	console.log("Please provide an adress");
} else {
	geocode(address, (error, { lat, long, location }) => {
		if (error) {
			return console.log(error);
		}
		forecast(lat, long, (error, forecastData) => {
			if (error) {
				return console.log(error);
			}
			console.log(location);
			console.log(forecastData);
		});
	});
}
