import { Product } from '../types';
import { MOCK_PRODUCTS } from './mockData';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getProducts = async (): Promise<Product[]> => {
    await delay(800); // Simulate network delay
    return MOCK_PRODUCTS;
};

export const getProductById = async (id: number): Promise<Product | undefined> => {
    await delay(500);
    return MOCK_PRODUCTS.find((p) => p.id === id);
};
