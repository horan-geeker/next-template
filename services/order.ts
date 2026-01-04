import { ApiService } from './api';
import type { CommonResponse } from './http';

export interface Order {
    outTradeNo: string;
    tradeType: string; // 'stripe'
    totalAmount: number;
    currency: string;
    status: number; // 0: Pending/Created, 1: Paid
    createdAt: string;
    paidAt: string | null;
}

export interface OrderListResponse {
    list: Order[];
    total?: number;
}

export interface StripeCheckoutResponse {
    url: string;
    orderId: string;
}

class OrderService extends ApiService {
    /**
     * Get order history
     * GET /orders
     */
    public async getOrders(page: number = 1, pageSize: number = 20): Promise<CommonResponse<OrderListResponse>> {
        return this.get<OrderListResponse>('/orders', {
            params: { page, pageSize }
        });
    }

    /**
     * Create Stripe checkout session
     * POST /order/create-stripe-checkout
     */
    public async createStripeCheckout(priceId: string): Promise<CommonResponse<StripeCheckoutResponse>> {
        return this.post<StripeCheckoutResponse>('/order/create-stripe-checkout', {
            data: { priceId }
        });
    }
}

export const orderService = new OrderService();
