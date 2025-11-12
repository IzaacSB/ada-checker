import { Check } from 'lucide-react';
import { Card, CardBody, Button } from '../ui';
import type { PlanConfig } from '../../types';

export interface PricingCardProps {
  plan: PlanConfig;
  isPopular?: boolean;
  isCurrentPlan?: boolean;
  onSelect: () => void;
}

export function PricingCard({ plan, isPopular, isCurrentPlan, onSelect }: PricingCardProps) {
  return (
    <Card
      className={`relative ${
        isPopular ? 'border-2 border-primary-600 shadow-lg' : ''
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <CardBody className="p-6">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-slate-900">
              ${plan.price}
            </span>
            <span className="text-slate-600">/month</span>
          </div>
        </div>

        <ul className="space-y-3 mb-6">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-slate-600">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          variant={isPopular ? 'primary' : 'outline'}
          className="w-full"
          onClick={onSelect}
          disabled={isCurrentPlan}
        >
          {isCurrentPlan ? 'Current Plan' : 'Select Plan'}
        </Button>
      </CardBody>
    </Card>
  );
}
