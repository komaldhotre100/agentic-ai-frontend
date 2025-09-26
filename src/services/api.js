import axios from "axios";

const BASE_URL = "http://localhost:8080/api/advisory";

export const generateAdvisory = async (data) => {
  try {
    const response = await axios.post(`${BASE_URL}/generate`, data);
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
