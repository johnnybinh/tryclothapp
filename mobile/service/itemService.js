import Axios from "axios";

const axiosInstance = Axios.create({ baseURL: "http://localhost:8888/api/v1" });

export const fetchItems = async () => {
    try {
        const response = await axiosInstance.get("/item/");
        return response.data;
    } catch (error) {
        console.error("Error fetching items:", error);
        return [];
    }
};
