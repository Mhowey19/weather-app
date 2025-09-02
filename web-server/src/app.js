const path = require("path");
const express = require("express");
const hbs = require("hbs");
const app = express();
const forecast = require("./utils/forecast");
const geocode = require("./utils/geocode");

//Exprss config paths
const publicDirectory = path.join(__dirname, "../public");
const viewsPath = path.join(__dirname, "../templates/views");
const partialsPath = path.join(__dirname, "../templates/partials");

//sets up handle bars and views location
app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);

//Static directory setup
app.use(express.static(publicDirectory));

//runs to the local broswer
app.listen(3000, () => {
	console.log("server is running on port 3000");
});

//pathway to index.hbs
app.get("", (req, res) => {
	res.render("index", {
		title: "Weather",
		name: "Michael",
	});
});

app.get("/products", (req, res) => {
	//Ensures a search is added must have return or a else statment
	if (!req.query.search) {
		return res.send({
			error: "You must provide a seach term",
		});
	}
	console.log(req.query);
	res.send({
		products: [],
	});
});

app.get("/about", (req, res) => {
	res.render("about", {
		title: "About Me",
		name: "Michael",
	});
});

app.get("/help", (req, res) => {
	res.render("help", {
		title: "Need Help",
		text: "This page is used to help you",
		name: "Michael",
	});
});

app.get("/weather", (req, res) => {
	if (!req.query.address) {
		return res.send({
			error: "You must provide an address",
		});
	}
	geocode(req.query.address, (error, { latitude, longitude, location }) => {
		if (error) {
			return res.send({ error });
		}

		geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
			if (error) {
				return res.send({ error });
			}

			forecast(latitude, longitude, (error, forecastData) => {
				if (error) {
					return res.send({ error });
				}

				res.send({
					forecast: forecastData,
					location,
					address: req.query.address,
				});
			});
		});
	});
});

app.get("/help/*", (req, res) => {
	res.render("error", {
		title: "404",
		name: "Michael",
		errorMessage: "Help article not found",
	});
});

//Shows 404 page must be a the bottom
app.get("*", (req, res) => {
	res.render("error", {
		title: "404",
		name: "Michael",
		errorMessage: "Page not found",
	});
});
