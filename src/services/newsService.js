import api from "../lib/api";

export const fetchNewsArticles = async () => {
  const { data } = await api.get("/api/news");
  return data;
};
