export interface ApiResponse<T = any> {
  data: T;
  error: ApiError | null;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, any>;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

export interface SearchParams extends PaginationParams {
  query?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
}
