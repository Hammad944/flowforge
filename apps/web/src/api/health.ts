import axios  from "axios";
import { ApiHealth } from "@flowforge/shared";

console.log("ApiHealth type loaded");

export const getHealth = async() => {
    const res = await axios.get<ApiHealth>("http://localhost:4000/health");
    return res.data
}