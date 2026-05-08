const reverseGeocode = async (latitude, longitude) => {
  try {
    const url =
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=4&lat=${latitude}&lon=${longitude}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "OrbitalX/1.0",
      },
    });

    if (!response.ok) {
      throw new Error(`Reverse geocode failed: ${response.status}`);
    }

    const data = await response.json();
    const address = data.address || {};

    return (
      address.city ||
      address.town ||
      address.village ||
      address.state ||
      address.country ||
      data.display_name ||
      "Open Ocean"
    );
  } catch {
    return "Open Ocean";
  }
};

export default async function handler(request, response) {
  try {
    const issResponse = await fetch("http://api.open-notify.org/iss-now.json");
    if (!issResponse.ok) {
      throw new Error(`ISS request failed: ${issResponse.status}`);
    }

    const issData = await issResponse.json();
    const latitude = Number(issData.iss_position.latitude);
    const longitude = Number(issData.iss_position.longitude);
    const region = await reverseGeocode(latitude, longitude);

    response.setHeader("Cache-Control", "s-maxage=10, stale-while-revalidate=30");
    return response.status(200).json({
      latitude,
      longitude,
      timestamp: issData.timestamp,
      region,
      altitude: 408,
      orbitalVelocity: 27600,
      telemetryStatus: "Nominal",
    });
  } catch (error) {
    return response.status(500).json({
      message: "Unable to load ISS telemetry.",
      detail: error.message,
    });
  }
}
