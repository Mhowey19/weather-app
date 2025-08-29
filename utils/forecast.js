const request = require("postman-request");

const forecast = (latitude, longitude, callback) => {
	const url = `http://api.weatherstack.com/current?access_key=41fef99cc90101a72256b43df206adaa&query=${latitude},${longitude}&units=f`;

	request({ url, json: true }, (error, { body }) => {
		if (error) {
			callback(`Error ${undefined}`);
		} else if (body.error) {
			callback(`Unable to find a location ${undefined}`);
		} else {
			callback(
				`${body.current.weather_descriptions[0]}. It's ${body.current.temperature} degrees and there is a ${body.current.precip} chance of percipitation`
			);
		}
	});
};

module.exports = forecast;
