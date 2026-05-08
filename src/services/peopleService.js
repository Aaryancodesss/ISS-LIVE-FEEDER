import api from "../lib/api";

export const fetchPeopleInSpace = async () => {
  const { data } = await api.get("/api/people");
  return data;
};
