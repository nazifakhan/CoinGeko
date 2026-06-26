import axiosInstance from "../helpers/axiosInstance";

async function fetchCoinData(page =1, currency = 'usd') {
  const PerPage = 10;
  try {
    const response = await axiosInstance.get(
      `coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${PerPage}&page=${page}`
    );
    
    return response.data;
  } catch (error) {
    console.error("Error fetching coin data:", error);
    return null;
  }
}

export default fetchCoinData;
