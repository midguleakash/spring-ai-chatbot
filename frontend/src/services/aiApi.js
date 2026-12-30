
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const sendMessage = async (message) => {
    const response = await API.get("/api/ai/chat", {
        params: { message },
    });

    return response.data;
};
