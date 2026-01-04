import { ApiService } from './api';
import type { CommonResponse } from './http';

export interface Goods {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    discount: number;
    stripePriceId: string;
    credit: number;
    status: number;
    createdAt: string;
    updatedAt: string;
}

export interface GoodsListResponse {
    items: Goods[];
}

class GoodsService extends ApiService {
    /**
     * Get list of goods
     * GET /goods
     */
    public async getGoods(): Promise<CommonResponse<GoodsListResponse>> {
        return this.get<GoodsListResponse>('/goods');
    }
}

export const goodsService = new GoodsService();
