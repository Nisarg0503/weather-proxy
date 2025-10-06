import fetch from "node-fetch";

export default async function handler(req, res) {
  const city = req.query.city || "kolhapur";

  try {
    // API URLs for all four components
    const urls = [
      `https://api.weatherapi.com/v1/current.json?key=660a895a2b6e401f95363917251809 &q=${city}`,
      `https://api.weatherapi.com/v1/forecast.json?key=660a895a2b6e401f95363917251809 &q=${city}&days=3`,
      `https://api.weatherapi.com/v1/astronomy.json?key=660a895a2b6e401f95363917251809 &q=${city}`,
      `https://api.weatherapi.com/v1/marine.json?key=660a895a2b6e401f95363917251809 &q=${city}&days=1`,
    ];

    // Fetch all endpoints in parallel
    const responses = await Promise.all(urls.map((url) => fetch(url)));

    // Check for any failed response
    for (let r of responses) {
      if (!r.ok) {
        return res.status(r.status).json({ error: "Failed to fetch data" });
      }
    }

    // Parse all JSON responses
    const data = await Promise.all(responses.map((r) => r.json()));

    // Send combined response
    res.status(200).json({
      current: data[0],
      forecast: data[1],
      astronomy: data[2],
      marine: data[3],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
}
