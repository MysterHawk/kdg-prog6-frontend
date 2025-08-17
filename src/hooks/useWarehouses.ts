import { useQuery } from '@tanstack/react-query';
import { fetchWarehouses } from '../api/WarehouseService';
import type { Warehouse } from '../types/Warehouse';

export const useWarehouses = () => {
    return useQuery<Warehouse[], Error>({
        queryKey: ['warehouses'],
        queryFn: fetchWarehouses,
        refetchInterval: 10000, // Poll every 10 seconds
        staleTime: 5000,
        retry: false,
    });
};