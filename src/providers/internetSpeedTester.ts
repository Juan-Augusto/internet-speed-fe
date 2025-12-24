import axios from "axios";

export const internetSpeedTestProvider = () => {
  const provider = axios.create({
    baseURL: import.meta.env.VITE_APP_INTERNET_SPEED_TEST_API,
    headers: {
      common: "no-cache, no-store, must-revalidate",
    },
  });

  return provider;
};
