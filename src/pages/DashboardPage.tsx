import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, AlertTriangle, Globe, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button, Input, Card, CardBody, CardTitle, Badge, LoadingPage } from '../components/ui';
import { UsageBar } from '../components/features';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../hooks/useSubscription';
import { supabase } from '../lib/supabase';
import { formatDate, formatDateTime } from '../utils/helpers';
import type { Scan, Website } from '../types';
import { toast } from 'sonner';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscription, loading: subLoading } = useSubscription();

  const [scans, setScans] = useState<Scan[]>([]);
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickScanUrl, setQuickScanUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [scansRes, websitesRes] = await Promise.all([
        supabase
          .from('scans')
          .select('*')
          .eq('user_id', user?.id)
          .order('created_at', { ascending: false })
          .limit(10),
        supabase
          .from('websites')
          .select('*')
          .eq('user_id', user?.id)
          .order('created_at', { ascending: false }),
      ]);

      if (scansRes.data) setScans(scansRes.data);
      if (websitesRes.data) setWebsites(websitesRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickScanUrl) return;

    setIsScanning(true);
    try {
      // In production, this would call the API
      toast.info('Scan started! This feature will be connected to the backend.');
      setQuickScanUrl('');
    } catch (error) {
      toast.error('Failed to start scan');
    } finally {
      setIsScanning(false);
    }
  };

  // Calculate stats
  const totalScans = scans.length;
  const completedScans = scans.filter((s) => s.status === 'complete');
  const totalIssues = completedScans.reduce((sum, s) => sum + (s.violations_count || 0), 0);
  const averageScore =
    completedScans.length > 0
      ? Math.round(
          completedScans.reduce((sum, s) => sum + (s.score || 0), 0) /
            completedScans.length
        )
      : 0;

  // Prepare chart data (last 7 scans)
  const chartData = completedScans
    .slice(0, 7)
    .reverse()
    .map((scan) => ({
      date: formatDate(scan.created_at),
      score: scan.score || 0,
    }));

  if (loading || subLoading) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600">
            Welcome back! Here's an overview of your accessibility monitoring.
          </p>
        </div>

        {/* Quick Scan */}
        <Card className="mb-8">
          <CardBody className="p-6">
            <form onSubmit={handleQuickScan} className="flex gap-3">
              <Input
                type="url"
                placeholder="Enter URL to scan (e.g., https://example.com)"
                value={quickScanUrl}
                onChange={(e) => setQuickScanUrl(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" isLoading={isScanning}>
                <Plus className="h-4 w-4 mr-2" />
                Quick Scan
              </Button>
            </form>
          </CardBody>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Scans</p>
                  <p className="text-3xl font-bold text-slate-900">{totalScans}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Issues Found</p>
                  <p className="text-3xl font-bold text-slate-900">{totalIssues}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Average Score</p>
                  <p className="text-3xl font-bold text-slate-900">{averageScore}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Sites Monitored</p>
                  <p className="text-3xl font-bold text-slate-900">{websites.length}</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Globe className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Score Trend Chart */}
            <Card>
              <CardBody className="p-6">
                <CardTitle className="mb-4">Accessibility Score Trend</CardTitle>
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={{ fill: '#2563eb' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-slate-500">
                    No scan data available yet. Run your first scan to see trends!
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Recent Scans */}
            <Card>
              <CardBody className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <CardTitle>Recent Scans</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/websites')}
                  >
                    View All
                  </Button>
                </div>

                {scans.length > 0 ? (
                  <div className="space-y-3">
                    {scans.slice(0, 5).map((scan) => (
                      <div
                        key={scan.id}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                        onClick={() => navigate(`/scan/${scan.id}`)}
                      >
                        <div className="flex-1">
                          <p className="font-medium text-slate-900">
                            Scan #{scan.id.slice(0, 8)}
                          </p>
                          <p className="text-sm text-slate-600">
                            {formatDateTime(scan.created_at)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {scan.score !== null && (
                            <Badge
                              variant={
                                scan.score >= 90
                                  ? 'success'
                                  : scan.score >= 70
                                  ? 'warning'
                                  : 'danger'
                              }
                            >
                              Score: {scan.score}
                            </Badge>
                          )}
                          <Badge
                            variant={
                              scan.status === 'complete'
                                ? 'success'
                                : scan.status === 'failed'
                                ? 'danger'
                                : scan.status === 'scanning'
                                ? 'info'
                                : 'default'
                            }
                          >
                            {scan.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    <p>No scans yet. Start your first scan above!</p>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Usage */}
            {subscription && (
              <UsageBar
                used={subscription.scans_used}
                limit={subscription.scans_limit}
              />
            )}

            {/* Quick Actions */}
            <Card>
              <CardBody className="p-6">
                <CardTitle className="mb-4">Quick Actions</CardTitle>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/websites')}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Website
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => navigate('/subscription')}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </div>
              </CardBody>
            </Card>

            {/* Subscription Info */}
            {subscription && (
              <Card>
                <CardBody className="p-6">
                  <CardTitle className="mb-4">Current Plan</CardTitle>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-slate-900 capitalize">
                      {subscription.plan_type}
                    </p>
                    <p className="text-sm text-slate-600">
                      {subscription.scans_limit} scans per month
                    </p>
                    {subscription.current_period_end && (
                      <p className="text-xs text-slate-500">
                        Renews {formatDate(subscription.current_period_end)}
                      </p>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-3"
                      onClick={() => navigate('/subscription')}
                    >
                      Manage Subscription
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
