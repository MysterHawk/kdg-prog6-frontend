// src/hooks/useTrucksOnSite.ts
import { useQuery } from '@tanstack/react-query';
import { fetchTrucksOnSite } from '../api/TruckService.ts';
import type {TrucksOnSiteResponse} from "../types/TrucksOnSiteResponse.ts";

export const useTrucksOnSite = () => {
    return useQuery<TrucksOnSiteResponse, Error>({
        queryKey: ['trucksOnSite'],
        queryFn: fetchTrucksOnSite,
        refetchInterval: 10000, // Auto refresh every 10 seconds
        staleTime: 10000,
    });
};