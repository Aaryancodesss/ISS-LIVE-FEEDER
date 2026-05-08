import api from "../lib/api";

export const askOrbitalAi = async (payload) => {
  const { data } = await api.post("/api/chat", payload);
  return data;
};
