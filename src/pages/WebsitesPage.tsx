import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button, Card, CardBody, CardTitle, Input, Modal, LoadingPage } from '../components/ui';
import { WebsiteCard } from '../components/features';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { isValidUrl, normalizeUrl } from '../utils/helpers';
import type { Website, WebsiteFormData } from '../types';

export function WebsitesPage() {
  const { user } = useAuth();
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WebsiteFormData>();

  useEffect(() => {
    fetchWebsites();
  }, []);

  const fetchWebsites = async () => {
    try {
      const { data, error } = await supabase
        .from('websites')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setWebsites(data);
    } catch (error) {
      console.error('Error fetching websites:', error);
      toast.error('Failed to load websites');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: WebsiteFormData) => {
    if (!isValidUrl(data.url)) {
      toast.error('Please enter a valid URL');
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('websites').insert({
        user_id: user?.id,
        url: normalizeUrl(data.url),
        name: data.name || null,
      });

      if (error) throw error;

      toast.success('Website added successfully!');
      reset();
      setIsModalOpen(false);
      fetchWebsites();
    } catch (error) {
      console.error('Error adding website:', error);
      toast.error('Failed to add website');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleScan = (websiteId: string) => {
    toast.info('Starting scan - This feature will be connected to the backend');
  };

  const handleDelete = async (websiteId: string) => {
    if (!confirm('Are you sure you want to delete this website?')) return;

    try {
      const { error } = await supabase.from('websites').delete().eq('id', websiteId);

      if (error) throw error;

      toast.success('Website deleted successfully');
      fetchWebsites();
    } catch (error) {
      console.error('Error deleting website:', error);
      toast.error('Failed to delete website');
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Websites</h1>
            <p className="text-slate-600">Manage and monitor your websites</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Website
          </Button>
        </div>

        {/* Websites Grid */}
        {websites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((website) => (
              <WebsiteCard
                key={website.id}
                website={website}
                onScan={handleScan}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardBody className="p-12 text-center">
              <div className="max-w-sm mx-auto">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  No websites yet
                </h3>
                <p className="text-slate-600 mb-6">
                  Add your first website to start monitoring accessibility
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Website
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Add Website Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Add New Website"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Website URL"
              type="url"
              placeholder="https://example.com"
              error={errors.url?.message}
              {...register('url', {
                required: 'URL is required',
                validate: (value) =>
                  isValidUrl(value) || 'Please enter a valid URL',
              })}
            />

            <Input
              label="Website Name (Optional)"
              type="text"
              placeholder="My Awesome Website"
              helperText="Give your website a friendly name"
              {...register('name')}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting}>
                Add Website
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
