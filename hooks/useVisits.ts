import { useState, useEffect, useCallback } from 'react';
import { Visit } from '@/types/visit';

interface UseVisitsReturn {
  upcomingVisits: Visit[];
  pastVisits: Visit[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  scheduleVisit: (propertyId: string, date: string, time: string) => Promise<void>;
  cancelVisit: (visitId: string) => Promise<void>;
  rescheduleVisit: (visitId: string, newDate: string, newTime: string) => Promise<void>;
}

export const useVisits = (): UseVisitsReturn => {
  const [upcomingVisits, setUpcomingVisits] = useState<Visit[]>([]);
  const [pastVisits, setPastVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVisits = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/visits');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch visits: ${response.statusText}`);
      }

      const data = await response.json();
      setUpcomingVisits(data.upcoming || []);
      setPastVisits(data.past || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      console.error('Error fetching visits:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const scheduleVisit = useCallback(async (propertyId: string, date: string, time: string) => {
    try {
      const response = await fetch('/api/visits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyId,
          date,
          time,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to schedule visit: ${response.statusText}`);
      }

      await fetchVisits(); // Refresh visits list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to schedule visit');
    }
  }, [fetchVisits]);

  const cancelVisit = useCallback(async (visitId: string) => {
    try {
      const response = await fetch(`/api/visits/${visitId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to cancel visit: ${response.statusText}`);
      }

      await fetchVisits(); // Refresh visits list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to cancel visit');
    }
  }, [fetchVisits]);

  const rescheduleVisit = useCallback(async (visitId: string, newDate: string, newTime: string) => {
    try {
      const response = await fetch(`/api/visits/${visitId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: newDate,
          time: newTime,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to reschedule visit: ${response.statusText}`);
      }

      await fetchVisits(); // Refresh visits list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to reschedule visit');
    }
  }, [fetchVisits]);

  const refetch = useCallback(() => {
    fetchVisits();
  }, [fetchVisits]);

  useEffect(() => {
    fetchVisits();
  }, [fetchVisits]);

  return {
    upcomingVisits,
    pastVisits,
    loading,
    error,
    refetch,
    scheduleVisit,
    cancelVisit,
    rescheduleVisit,
  };
};
