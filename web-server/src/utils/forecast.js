const request = require("postman-request");

const forecast = (latitude, longitude, callback) => {
	const url = `http://api.weatherstack.com/current?access_key=41fef99cc90101a72256b43df206adaa&query=${latitude},${longitude}&units=f`;

	request({ url, json: true }, (error, { body }) => {
		if (error) {
			callback("Unable to connect to weather service!", undefined);
		} else if (body.error) {
			callback("Unable to find location!", undefined);
		} else {
			callback(undefined, {
				description: body.current.weather_descriptions[0],
				temperature: body.current.temperature,
			});
		}
	});
};

module.exports = forecast;
