import { apiClient } from '../../../services/api/apiClient';
import type {
  ListingsFilters,
  ListingsListResponse,
  ListingsSummary,
} from '../types/listings.types';

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

type GetListingsRequestParams = {
  filters: ListingsFilters;
  page: number;
  limit?: number;
};

export const getListingsRequest = async ({
  filters,
  page,
  limit = 10,
}: GetListingsRequestParams) => {
  const params = new URLSearchParams();

  if (filters.userId.trim()) {
    params.set('userId', filters.userId.trim());
  }

  if (filters.storeId.trim()) {
    params.set('storeId', filters.storeId.trim());
  }

  if (filters.search.trim()) {
    params.set('search', filters.search.trim());
  }

  if (filters.status !== 'ALL') {
    params.set('status', filters.status);
  }

  if (filters.sellerType !== 'ALL') {
    params.set('sellerType', filters.sellerType);
  }

  params.set('sortBy', filters.sortBy);
  params.set('sortOrder', filters.sortOrder);
  params.set('page', String(page));
  params.set('limit', String(limit));

  return apiClient.get<ApiResponse<ListingsListResponse>>(`/admin/listings?${params.toString()}`);
};

export const getListingsSummaryRequest = async ({ userId = '', storeId = '' }) => {
  const params = new URLSearchParams();

  if (userId) {
    params.set('userId', userId);
  }

  if (storeId) {
    params.set('storeId', storeId);
  }

  return apiClient.get<ApiResponse<ListingsSummary>>(
    `/admin/listings/summary?${params.toString()}`,
  );
};
