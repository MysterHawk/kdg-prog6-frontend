import type {WarehouseActivity} from "./WarehouseActivity.ts";
import type {SellerId} from "./SellerId.ts";

export interface Warehouse {
    warehouseNumber: number;
    sellerId: SellerId;
    rawMaterial: string;
    currentCapacity: number;
    lastUpdate: string; // ISO string
    activities: WarehouseActivity[];
}