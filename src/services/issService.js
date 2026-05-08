import api from "../lib/api";

export const fetchIssTelemetry = async () => {
  const { data } = await api.get("/api/iss");
  return data;
};
