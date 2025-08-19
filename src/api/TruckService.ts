// src/api/TruckService.ts
import axios from 'axios';
import type { TrucksOnSiteResponse } from '../types/TrucksOnSiteResponse';
import {API_BASE_URL} from "../config/api.ts";

const API_BASE = `${API_BASE_URL}/trucks`;
const truckApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch the number of trucks currently on site
 */
export const fetchTrucksOnSite = async (): Promise<TrucksOnSiteResponse> => {
    try {
        const response = await truckApi.get<TrucksOnSiteResponse>('/on-site');
        // Return default if no data or 204
        if (!response.data || response.status === 204) {
            return { numberOfTrucks: 0 };
        }
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Error fetching trucks on site:', error.message);
            // Return fallback value on error
            return { numberOfTrucks: 0 };
        }
        throw error;
    }
};