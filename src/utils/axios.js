import axios from "axios";
import constants from "./constants";

const instance = axios.create({
  baseURL: constants.BASE_URL,
  headers: {
    'Authorization': `Api-Key ${constants.API_KEY}`,
  },
});

instance.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === constants.STATUS.UNAUTHORIZED) {
      console.error("Unauthorized access, please log in.");
      // Optionally redirect or dispatch logout
    }
    return Promise.reject(error);
  }
);

export default instance;
export const API_KEY_HEADER = {
  headers: {
    'Authorization': `Api-Key ${constants.API_KEY}`,
  },
};