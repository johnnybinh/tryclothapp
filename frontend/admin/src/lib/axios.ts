import Axios from "axios";

export const axios = Axios.create({
  baseURL: process.env.BACKEND_URL,
  headers: {
    Authorization: localStorage.getItem("token"),
  },
});

// How to use axios
//axios.get('/endpoint')
