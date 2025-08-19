import axios from 'axios';
import type { PurchaseOrderStatus } from '../types/PurchaseOrderStatus';
import {API_BASE_URL} from "../config/api.ts";

const API_BASE = `${API_BASE_URL}/purchase-orders/status`;
const poApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch all purchase order statuses
 */
export const fetchPurchaseOrderStatuses = async (): Promise<PurchaseOrderStatus[]> => {
    try {
        const response = await poApi.get<PurchaseOrderStatus[]>(API_BASE);
        return response.status === 204 || !response.data ? [] : response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 204) return [];
            console.error('Error fetching purchase order statuses:', error.message);
        }
        throw error;
    }
};