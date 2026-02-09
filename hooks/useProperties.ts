import { Property } from '@/types/property';
import { useCallback, useEffect, useState } from 'react';

interface UsePropertiesReturn {
  properties: Property[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  fetchMore: () => void;
  onLoadMore: () => void;
  hasMore: boolean;
}

interface PropertyFilters {
  type?: string;
  priceRange?: [number, number];
  location?: string;
  features?: string[];
  listingType?: 'RENT' | 'SALE';
}

export const useProperties = (
  filters: PropertyFilters = {},
  initialLimit: number = 10
): UsePropertiesReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);

  const fetchProperties = useCallback(async (isLoadMore = false) => {
    try {
      setLoading(true);
      setError(null);

      // Build query string from filters
      const queryParams = new URLSearchParams({
        limit: initialLimit.toString(),
        offset: isLoadMore ? offset.toString() : '0',
        ...(filters.type && { type: filters.type }),
        ...(filters.listingType && { listingType: filters.listingType }),
        ...(filters.location && { location: filters.location }),
        ...(filters.priceRange && {
          minPrice: filters.priceRange[0].toString(),
          maxPrice: filters.priceRange[1].toString(),
        }),
        ...(filters.features && { features: filters.features.join(',') }),
      });

      const response = await fetch(`/api/properties?${queryParams}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch properties: ${response.statusText}`);
      }

      const data = await response.json();

      if (isLoadMore) {
        setProperties(prev => [...prev, ...data.properties]);
      } else {
        setProperties(data.properties);
        setOffset(0);
      }

      setHasMore(data.properties.length === initialLimit);
      setOffset(prev => prev + data.properties.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  }, [filters, initialLimit, offset]);

  const refetch = useCallback(() => {
    fetchProperties(false);
  }, [fetchProperties]);

  const fetchMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchProperties(true);
    }
  }, [fetchProperties, loading, hasMore]);

  useEffect(() => {
    fetchProperties(false);
  }, [fetchProperties]);

  return {
    properties,
    loading,
    error,
    refetch,
    fetchMore,
    onLoadMore: fetchMore,
    hasMore,
  };
};
