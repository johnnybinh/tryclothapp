import Axios from "axios";

const url = process.env.EXPO_PUBLIC_BACKEND_PATH;
const axiosInstance = Axios.create({ baseURL: `http://${url}:8888/api/v1/tryclothapp`});

export const fetchItems = async (onError, onSuccess) => {
    try {
        const response = await axiosInstance.get("/displayItems");
        if (!response.data || response.data.length === 0) {
            if (onError) onError();
            return [];
        } else {
            if (onSuccess) onSuccess();
        }
        return response.data;
    } catch (error) {
        if (onError) onError();
        console.error("Error fetching items:", error);
        return [];
    }
};
