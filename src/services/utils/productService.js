import { productApi } from "../api/productApi"
import { postMethod, deleteMethod, getMethod, putMethod } from "../httpMethods";

export const getProduct = async (page, limit, search, category, brand, minPrice, maxPrice) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.getProduct}?search=${search}&category=${category}&brand=${brand.join(',')}&minPrice=${minPrice}&maxPrice=${maxPrice}&page=${page}&limit=${limit}`, getMethod());
    const result = await response.json();
    return result;
}

export const getProductById = async (prodId) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.getProduct}${prodId}`, getMethod());
    const result = await response.json();
    return result;
}

export const addProduct = async (data) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.addProduct}`, postMethod(data));
    const result = await response.json();
    return result;
}

export const updateProduct = async (prodId, data) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.updateProduct}${prodId}`, putMethod(data));
    const result = await response.json();
    return result;
}

export const deleteProduct = async (prodId) => {
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URI}${productApi.deleteProduct}${prodId}`, deleteMethod());
    const result = await response.json();
    return result;
} 