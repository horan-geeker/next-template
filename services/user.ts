import { ApiService } from './api';
import type { CommonResponse } from './http';

export interface UserInfo {
    id: number;
    name: string;
    avatar: string;
    email: string;
    credit: number;
    loginAt: string;
}

class UserService extends ApiService {
    /**
     * Get user info
     * GET /userinfo
     */
    public async getUserInfo(): Promise<CommonResponse<UserInfo>> {
        return this.get<UserInfo>('/userinfo');
    }
}

export const userService = new UserService();
