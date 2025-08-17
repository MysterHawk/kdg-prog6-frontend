// src/api/TruckService.ts
import axios from 'axios';
import type {TrucksOnSiteResponse} from "../types/TrucksOnSiteResponse.ts";

const API_BASE = 'http://localhost:8090/api/trucks';

const truckApi = axios.create({
    baseURL: API_BASE,
});

/**
 * Fetch the number of trucks currently on site
 */
export const fetchTrucksOnSite = async (): Promise<TrucksOnSiteResponse> => {
    const response = await truckApi.get<TrucksOnSiteResponse>('/on-site');
    return response.data;
};