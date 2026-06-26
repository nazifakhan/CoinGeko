import axiosInstance from "../helpers/axiosInstance";

async function fetchCoinHistoricData(id , interval , days = 7,currency ='usd' , ) {
  const PerPage = 10;
  try {
    const response = await axiosInstance.get(
      `/coins/${id}/market_chart?days=${days}&vs_currency=${currency}&interval=${interval}`
    );
    
    return response.data;
  } catch (error) {
    console.error("Error fetching coin data:", error);
    return null;
  }
}

export default fetchCoinHistoricData;
