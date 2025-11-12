import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, RefreshCw, ArrowLeft, Filter } from 'lucide-react';
import { Button, Card, CardBody, CardTitle, Badge, LoadingPage } from '../components/ui';
import { AccessibilityScoreGauge, IssueCard } from '../components/features';
import { supabase } from '../lib/supabase';
import { formatDateTime } from '../utils/helpers';
import type { Scan, ScanResult, AccessibilityIssue } from '../types';
import { toast } from 'sonner';

export function ScanResultsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [scan, setScan] = useState<Scan | null>(null);
  const [results, setResults] = useState<ScanResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');

  useEffect(() => {
    if (id) {
      fetchScanData();
    }
  }, [id]);

  const fetchScanData = async () => {
    try {
      const [scanRes, resultsRes] = await Promise.all([
        supabase.from('scans').select('*').eq('id', id).single(),
        supabase.from('scan_results').select('*').eq('scan_id', id),
      ]);

      if (scanRes.data) setScan(scanRes.data);
      if (resultsRes.data) setResults(resultsRes.data);
    } catch (error) {
      console.error('Error fetching scan data:', error);
      toast.error('Failed to load scan results');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = (format: 'pdf' | 'csv') => {
    toast.info(`Export to ${format.toUpperCase()} - This feature will be implemented`);
  };

  const handleRescan = () => {
    toast.info('Rescan started - This feature will be connected to the backend');
  };

  if (loading) {
    return <LoadingPage />;
  }

  if (!scan) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Scan not found</h2>
          <Button onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // Aggregate all violations from all pages
  const allViolations: AccessibilityIssue[] = results.flatMap(
    (result) => result.violations || []
  );

  // Filter violations by severity
  const filteredViolations =
    selectedSeverity === 'all'
      ? allViolations
      : allViolations.filter((v) => v.impact === selectedSeverity);

  // Group by severity for stats
  const violationsBySeverity = {
    critical: allViolations.filter((v) => v.impact === 'critical').length,
    serious: allViolations.filter((v) => v.impact === 'serious').length,
    moderate: allViolations.filter((v) => v.impact === 'moderate').length,
    minor: allViolations.filter((v) => v.impact === 'minor').length,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="mb-3"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Scan Results</h1>
            <p className="text-slate-600">{formatDateTime(scan.created_at)}</p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleExport('pdf')}>
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" onClick={() => handleExport('csv')}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button onClick={handleRescan}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Re-scan
            </Button>
          </div>
        </div>

        {/* Score Overview */}
        <Card className="mb-8">
          <CardBody className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 items-center">
              <div className="flex justify-center">
                <AccessibilityScoreGauge score={scan.score || 0} size="lg" />
              </div>

              <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-3xl font-bold text-red-600">
                    {violationsBySeverity.critical}
                  </p>
                  <p className="text-sm text-red-800 mt-1">Critical</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <p className="text-3xl font-bold text-orange-600">
                    {violationsBySeverity.serious}
                  </p>
                  <p className="text-sm text-orange-800 mt-1">Serious</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-3xl font-bold text-yellow-600">
                    {violationsBySeverity.moderate}
                  </p>
                  <p className="text-sm text-yellow-800 mt-1">Moderate</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">
                    {violationsBySeverity.minor}
                  </p>
                  <p className="text-sm text-blue-800 mt-1">Minor</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-slate-600">Pages Scanned:</span>
                  <span className="font-semibold text-slate-900 ml-2">
                    {scan.pages_scanned}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Total Issues:</span>
                  <span className="font-semibold text-slate-900 ml-2">
                    {scan.violations_count || 0}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600">Passed Checks:</span>
                  <span className="font-semibold text-slate-900 ml-2">
                    {scan.passes_count || 0}
                  </span>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Filters */}
        <Card className="mb-6">
          <CardBody className="p-4">
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-slate-400" />
              <span className="text-sm font-medium text-slate-700">Filter by severity:</span>
              <div className="flex gap-2">
                {['all', 'critical', 'serious', 'moderate', 'minor'].map((severity) => (
                  <Button
                    key={severity}
                    size="sm"
                    variant={selectedSeverity === severity ? 'primary' : 'outline'}
                    onClick={() => setSelectedSeverity(severity)}
                  >
                    {severity.charAt(0).toUpperCase() + severity.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Issues List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Issues Found ({filteredViolations.length})
            </h2>
          </div>

          {filteredViolations.length > 0 ? (
            <div className="space-y-4">
              {filteredViolations.map((issue, idx) => (
                <IssueCard key={idx} issue={issue} />
              ))}
            </div>
          ) : (
            <Card>
              <CardBody className="p-12 text-center">
                <p className="text-slate-600">
                  {selectedSeverity === 'all'
                    ? 'No issues found! Your website has perfect accessibility.'
                    : `No ${selectedSeverity} issues found.`}
                </p>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
