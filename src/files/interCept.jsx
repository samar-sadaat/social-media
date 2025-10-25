import axios from "axios";


const InterCept = axios.create({
    baseURL: "https://social-media-backend-yq8s.onrender.com",
});
// Add a request interceptor
InterCept.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('id');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)

);
export default InterCept;