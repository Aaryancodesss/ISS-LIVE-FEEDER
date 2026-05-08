export const getCachedItem = (key, maxAgeMs) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > maxAgeMs) return null;
    return parsed.value;
  } catch {
    return null;
  }
};

export const setCachedItem = (key, value) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        value,
        timestamp: Date.now(),
      })
    );
  } catch {
    return null;
  }
};
