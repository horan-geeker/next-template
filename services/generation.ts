import { ApiService } from './api';
import type { CommonResponse } from './http';

export interface GenerateRequest {
    name: string;
    gender: number; // consts.Gender usually maps to int (1=Male, 2=Female or similar)
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    isLunar: boolean;
    locale?: string;
}

export interface GenerateResponse {
    generationId: number; // Changed from uint64 in Go to number (JS safe integer range usually covers IDs, or use string if really large)
}

export interface GenerationResult {
    status: number; // 0=Generating, 1=Success, 2=Failed
    contentText: string;
    createdAt: string;
    updatedAt: string;
}

// Assume detail response structure based on previous BaziAnalysisResponse or similar
export interface GenerationDetail {
    id: number;
    name: string;
    status: number;
    contentText: string; // JSON string containing chartData and analysis?
    createdAt: string;
    updatedAt: string;
}

export interface GenerationSummary {
    id: number;
    name: string;
    status: number;
    createdAt: string;
}

export interface GetGenerationsResp {
    list: GenerationSummary[];
    total: number;
}

class GenerationService extends ApiService {
    /**
     * Submit generation task
     * POST /aigc/generate
     */
    public async submitGenerate(data: GenerateRequest): Promise<CommonResponse<GenerateResponse>> {
        return this.post<GenerateResponse>('/generate', {
            data
        });
    }

    /**
     * Check generation result
     * GET /aigc/result?id=...
     */
    public async checkResult(id: number): Promise<CommonResponse<GenerationResult>> {
        return this.get<GenerationResult>('/generate/result', {
            params: { id }
        });
    }

    /**
     * Get generation detail
     * GET /aigc/generations/:id
     */
    public async getGenerationDetail(id: number | string): Promise<CommonResponse<GenerationDetail>> {
        return this.get<GenerationDetail>(`/generations/${id}`);
    }

    /**
     * Get generations list
     * GET /aigc/generations
     */
    public async getGenerations(page: number = 1, size: number = 20): Promise<CommonResponse<GetGenerationsResp>> {
        return this.get<GetGenerationsResp>('/generations', {
            params: { page, size }
        });
    }
}

export const generationService = new GenerationService();
