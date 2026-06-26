import axiosInstance from "../helpers/axiosInstance";

async function fetchCoinDetails(id) {
  const PerPage = 10;
  try {
    const response = await axiosInstance.get(
      `/coins/${id}`
    );
    
    return response.data;
  } catch (error) {
    console.error("Error fetching coin data:", error);
    return null;
  }
}

export default fetchCoinDetails;
