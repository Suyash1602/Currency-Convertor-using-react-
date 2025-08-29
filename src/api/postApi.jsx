import axios from "axios";

// Use only the API root as baseURL
const api = axios.create({
  baseURL: "https://v6.exchangerate-api.com/v6/d17516a825d69d22b7a820f9",
});

export const currencyConvertor = (fromCurrency, toCurrency, amount) => {
  return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
};
