// src/api/PurchaseOrderService.ts
import axios from 'axios';
import type { PurchaseOrderStatus } from '../types/PurchaseOrderStatus';

const API_BASE = 'http://localhost:8090/api/purchase-orders/status';
const poApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch all purchase order statuses
 */
export const fetchPurchaseOrderStatuses = async (): Promise<PurchaseOrderStatus[]> => {
    const response = await poApi.get<PurchaseOrderStatus[]>(API_BASE);
    return response.status === 204 ? [] : response.data;
};