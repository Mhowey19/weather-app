const request = require("postman-request");
const geocode = (address, callback) => {
	const url = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(
		address
	)}&access_token=pk.eyJ1IjoibWljaGFlbC1oIiwiYSI6ImNtZXZ5bW53YzAxYWoya29vYzJscTc1dWEifQ.B55lLYh1mK2cIZPl1BVzHQ&limit=1`;
	request({ url: url, json: true }, (error, { body }) => {
		if (error) {
			callback("Unable to connect to location services!", undefined);
		} else if (!body || !body.features || body.features.length === 0) {
			callback("Unable to find location, try another search.", undefined);
		} else {
			const feature = body.features[0];
			callback(undefined, {
				latitude: feature.properties.coordinates.latitude,
				longitude: feature.properties.coordinates.longitude,
				location: feature.properties.full_address,
			});
		}
	});
};
module.exports = geocode;
