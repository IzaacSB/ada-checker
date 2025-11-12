import { useState } from 'react';
import { CreditCard, Calendar, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button, Card, CardBody, CardTitle, LoadingPage } from '../components/ui';
import { PricingCard, UsageBar } from '../components/features';
import { useSubscription } from '../hooks/useSubscription';
import { PLANS } from '../types';
import { formatDate } from '../utils/helpers';
import type { PlanType } from '../types';

export function SubscriptionPage() {
  const { subscription, loading, getRemainingScans } = useSubscription();
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);

  const handleUpgrade = (planType: PlanType) => {
    setSelectedPlan(planType);
    toast.info(`Upgrade to ${PLANS[planType].name} - Stripe integration will be added`);
  };

  const handleCancelSubscription = () => {
    if (!confirm('Are you sure you want to cancel your subscription?')) return;
    toast.info('Cancel subscription - This feature will be connected to Stripe');
  };

  if (loading) {
    return <LoadingPage />;
  }

  if (!subscription) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p>Subscription data not found</p>
      </div>
    );
  }

  const currentPlan = PLANS[subscription.plan_type];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Subscription</h1>
          <p className="text-slate-600">Manage your plan and billing</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Current Plan */}
          <Card>
            <CardBody className="p-6">
              <CardTitle className="mb-4">Current Plan</CardTitle>
              <div className="space-y-4">
                <div>
                  <p className="text-3xl font-bold text-slate-900 capitalize">
                    {subscription.plan_type}
                  </p>
                  <p className="text-slate-600 mt-1">
                    ${currentPlan.price}/month
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-600">
                      {subscription.current_period_end
                        ? `Renews ${formatDate(subscription.current_period_end)}`
                        : 'Free Plan'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600 mb-2">Plan includes:</p>
                  <ul className="space-y-1">
                    {currentPlan.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-sm text-slate-700">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Usage */}
          <div className="lg:col-span-2">
            <UsageBar
              used={subscription.scans_used}
              limit={subscription.scans_limit}
            />

            <Card className="mt-6">
              <CardBody className="p-6">
                <CardTitle className="mb-4">Usage Details</CardTitle>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-slate-600">Scans Used</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {subscription.scans_used}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Scans Remaining</p>
                    <p className="text-2xl font-bold text-green-600">
                      {getRemainingScans()}
                    </p>
                  </div>
                </div>

                {getRemainingScans() === 0 && (
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-900">
                        Scan limit reached
                      </p>
                      <p className="text-sm text-amber-700 mt-1">
                        Upgrade your plan to continue scanning
                      </p>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        </div>

        {/* Available Plans */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Available Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PricingCard
              plan={PLANS.free}
              isCurrentPlan={subscription.plan_type === 'free'}
              onSelect={() => handleUpgrade('free')}
            />
            <PricingCard
              plan={PLANS.starter}
              isPopular
              isCurrentPlan={subscription.plan_type === 'starter'}
              onSelect={() => handleUpgrade('starter')}
            />
            <PricingCard
              plan={PLANS.professional}
              isCurrentPlan={subscription.plan_type === 'professional'}
              onSelect={() => handleUpgrade('professional')}
            />
            <PricingCard
              plan={PLANS.agency}
              isCurrentPlan={subscription.plan_type === 'agency'}
              onSelect={() => handleUpgrade('agency')}
            />
          </div>
        </div>

        {/* Billing History */}
        <Card className="mb-8">
          <CardBody className="p-6">
            <CardTitle className="mb-4">Billing History</CardTitle>
            <div className="text-center py-8 text-slate-500">
              <CreditCard className="h-12 w-12 mx-auto mb-3 text-slate-400" />
              <p>No billing history yet</p>
              <p className="text-sm mt-1">
                Your invoices will appear here once you upgrade
              </p>
            </div>
          </CardBody>
        </Card>

        {/* Cancel Subscription */}
        {subscription.plan_type !== 'free' && (
          <Card>
            <CardBody className="p-6">
              <CardTitle className="mb-2">Cancel Subscription</CardTitle>
              <p className="text-sm text-slate-600 mb-4">
                Your subscription will remain active until the end of the current billing period.
              </p>
              <Button variant="danger" onClick={handleCancelSubscription}>
                Cancel Subscription
              </Button>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}
