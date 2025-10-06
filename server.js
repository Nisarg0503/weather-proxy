const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;

app.get("/api/current", async (req, res) => {
  const city = req.query.city || "kolhapur";
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=660a895a2b6e401f95363917251809&q=${city}`
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
