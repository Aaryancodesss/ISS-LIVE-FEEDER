export const formatCoordinate = (value, positive, negative) =>
  `${Math.abs(value).toFixed(2)}° ${value >= 0 ? positive : negative}`;

export const formatTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

export const formatDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
