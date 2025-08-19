import axios from 'axios';

const instance = axios.create({
  baseURL: "http" + (process.env.NODE_ENV === "production" ? "s" : "") + "://" + process.env.HOST,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default instance;