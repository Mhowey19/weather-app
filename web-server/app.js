const express = require("express");
const forecast = require("../utils/forecast");

const app = express();
//takes in route and a function.
app.get("", (req, res) => {
	res.send("Hello express!"); //displays in the browser
});
//runs to the local broswer
app.listen(3000, () => {
	console.log("server is running on port 3000");
});

app.get("/help", (req, res) => {
	res.send([
		{
			name: "Michael",
		},
		{
			name: "Akeelah",
		},
	]);
});

app.get("/about", (req, res) => {
	res.send("<hi>About</h1>");
});

app.get("/weather", (req, res) => {
	res.send({
		forecast: "Its snowing",
		location: "Charlotte",
	});
});
