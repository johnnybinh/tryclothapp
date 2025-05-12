import Axios from "axios";

const axiosInstance = Axios.create({ baseURL: "http://localhost:8082" });

export const fetchItems = async () => {
    try {
        const response = await axiosInstance.get("/item/");
        return response.data;
    } catch (error) {
        console.error("Error fetching items:", error);
        return [];
    }
};
