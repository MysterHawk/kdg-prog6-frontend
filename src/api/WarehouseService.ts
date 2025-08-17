import axios from 'axios';
import type { Warehouse } from '../types/Warehouse';

const API_BASE = 'http://localhost:8090/api/warehouses';
const warehouseApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch all warehouses
 */
export const fetchWarehouses = async (): Promise<Warehouse[]> => {
    const response = await warehouseApi.get<Warehouse[]>('');
    return response.status === 204 ? [] : response.data;
};