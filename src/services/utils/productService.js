import { productApi } from "../api/productApi"
import { addMethod, deleteMethod, getMethod } from "../httpMethods";

export const getProduct = async () => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.getProduct}`, getMethod());
    const result = await response.json();
    return result;
}

export const addProduct = async (data) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.addProduct}`, addMethod(data));
    const result = await response.json();
    return result;
}

export const deleteProduct = async (prodId) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.deleteProduct}${prodId}`, deleteMethod());
    const result = await response.json();
    return result;
} 