import { authApi } from "../api/authApi"
import { postMethod } from "../httpMethods";

export const login = async (data) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${authApi.login}`, postMethod(data));
    const result = await response.json();
    return result;
}