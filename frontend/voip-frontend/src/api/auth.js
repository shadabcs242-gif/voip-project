import axios from "axios";

import { API_URL } from "./config";

export const loginUser = (data) => {
  return axios.post(`${API_URL}/login`, data);
};
