import { useQuery } from '@tanstack/react-query';
import { findSuitableRoomsWithAi, AiFilterCriteria, AiRecommendationResult } from '../service/aiService';

export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
}

/**
 * Custom React Query hook to fetch AI-recommended room lists based on search criteria.
 * Utilizes @tanstack/react-query under the hood for automatic caching and state management.
 *
 * @param criteria The filter and notes criteria chosen by the user.
 * @param enabled Optional flag to conditionally enable/disable the query.
 */
export const useAiRoomsQuery = (
  criteria: AiFilterCriteria,
  enabled = true
) => {
  return useQuery<ApiResponse<AiRecommendationResult[]>>({
    queryKey: ['aiRecommendedRooms', criteria],
    queryFn: async () => {
      try {
        const results = await findSuitableRoomsWithAi(criteria);
        return {
          statusCode: 0,
          data: results,
          message: 'Lấy danh sách phòng thành công',
        };
      } catch (error: any) {
        return {
          statusCode: 500,
          data: [],
          message: error?.message || 'Có lỗi xảy ra khi lấy danh sách phòng từ AI',
        };
      }
    },
    enabled: enabled && !!criteria.locationQuery, // Run only if enabled and locationQuery is defined
    staleTime: 2 * 60 * 1000, // Cache results as fresh for 2 minutes to optimize API calls
  });
};

