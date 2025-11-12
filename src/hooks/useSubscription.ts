import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Subscription } from '../types';

export function useSubscription() {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      setLoading(false);
      return;
    }

    fetchSubscription();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('subscription-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'subscriptions',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchSubscription();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [user]);

  async function fetchSubscription() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user?.id)
        .single();

      if (error) throw error;
      setSubscription(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }

  const canScan = () => {
    if (!subscription) return false;
    return subscription.scans_used < subscription.scans_limit;
  };

  const getRemainingScans = () => {
    if (!subscription) return 0;
    return Math.max(0, subscription.scans_limit - subscription.scans_used);
  };

  const getUsagePercentage = () => {
    if (!subscription) return 0;
    return Math.round((subscription.scans_used / subscription.scans_limit) * 100);
  };

  return {
    subscription,
    loading,
    error,
    canScan,
    getRemainingScans,
    getUsagePercentage,
    refetch: fetchSubscription,
  };
}
