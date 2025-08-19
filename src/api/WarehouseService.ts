// src/api/WarehouseService.ts
import axios from 'axios';
import type { Warehouse } from '../types/Warehouse';
import {API_BASE_URL} from "../config/api.ts";

const API_BASE = `${API_BASE_URL}/warehouses`;
const warehouseApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch all warehouses
 */
export const fetchWarehouses = async (): Promise<Warehouse[]> => {
    try {
        const response = await warehouseApi.get<Warehouse[]>('');
        return response.status === 204 || !response.data ? [] : response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 204) return [];
            console.error('Error fetching warehouses:', error.message);
        }
        throw error;
    }
};