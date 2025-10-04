// src/services/api.js
import axios from "axios";

const Fetchapi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export default Fetchapi;
