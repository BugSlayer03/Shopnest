import axios from "axios";

const backendurl = "https://shopnest-backend-six.vercel.app";

const api = axios.create({
    baseURL: backendurl,
    withCredentials: true
})

export default api;
