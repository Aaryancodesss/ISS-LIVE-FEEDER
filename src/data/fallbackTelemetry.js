export const fallbackTelemetry = {
  latitude: 18.52,
  longitude: -42.17,
  timestamp: Math.floor(Date.now() / 1000),
  region: "Atlantic Ocean",
  altitude: 408,
  orbitalVelocity: 27600,
  telemetryStatus: "Simulated",
};

export const fallbackCrew = {
  number: 7,
  people: [
    { id: "crew-1", name: "Orbital Crew Alpha", craft: "ISS", status: "On mission" },
    { id: "crew-2", name: "Orbital Crew Beta", craft: "ISS", status: "On mission" },
    { id: "crew-3", name: "Orbital Crew Gamma", craft: "ISS", status: "On mission" },
  ],
};
