import axios from "axios";

export const loginUser = (data) => {
  return axios.post("http://YOUR_BACKEND_IP:5000/login", data);
};