import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Zap, Shield, BarChart, ChevronDown, ChevronUp } from 'lucide-react';
import { Button, Input, Card, CardBody } from '../components/ui';
import { PricingCard } from '../components/features';
import { PLANS } from '../types';
import { isValidUrl, normalizeUrl } from '../utils/helpers';

export function LandingPage() {
  const navigate = useNavigate();
  const [demoUrl, setDemoUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleFreeScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(demoUrl)) {
      alert('Please enter a valid URL');
      return;
    }

    setIsScanning(true);
    // Simulate scan - in production this would call the API
    setTimeout(() => {
      setIsScanning(false);
      navigate('/signup', { state: { scanUrl: normalizeUrl(demoUrl) } });
    }, 2000);
  };

  const faqs = [
    {
      question: 'What is WCAG compliance?',
      answer:
        'WCAG (Web Content Accessibility Guidelines) are international standards for making web content accessible to people with disabilities. We test for WCAG 2.1 Level AA compliance, which is required by law in many jurisdictions.',
    },
    {
      question: 'How accurate are the scans?',
      answer:
        'Our scans use industry-standard tools like axe-core to detect accessibility issues. While automated testing can catch 30-50% of accessibility issues, we provide detailed reports to help you manually review and fix the remaining issues.',
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer:
        'Yes! You can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period.',
    },
    {
      question: 'Do you offer a free trial?',
      answer:
        'We offer a free tier that includes 5 scans per month. This is perfect for trying out the service. No credit card required!',
    },
    {
      question: 'What happens if I exceed my scan limit?',
      answer:
        'If you reach your monthly scan limit, you can either wait until next month when your limit resets, or upgrade to a higher tier plan for immediate access to more scans.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-slate-50 pt-20 pb-32">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Make Your Website Accessible to Everyone
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Automated ADA compliance scanning that developers trust. Find issues, get fixes, avoid lawsuits.
            </p>

            {/* Demo Scanner */}
            <form onSubmit={handleFreeScan} className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="text"
                  placeholder="Enter your website URL (e.g., example.com)"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  isLoading={isScanning}
                  className="whitespace-nowrap"
                >
                  Start Free Scan
                </Button>
              </div>
              <p className="text-sm text-slate-500 mt-3">
                No credit card required • Single page scan • Instant results
              </p>
            </form>

            {/* Social Proof */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>10,000+ websites scanned</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>500+ businesses trust us</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>99.9% uptime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600">
              Three simple steps to ensure your website is accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-primary-600">1</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Enter Your URL
                </h3>
                <p className="text-slate-600">
                  Simply paste your website URL and let our scanner do the work. We'll crawl your site and analyze every page.
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-primary-600">2</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Get Detailed Report
                </h3>
                <p className="text-slate-600">
                  Receive a comprehensive report of all accessibility issues, categorized by severity with WCAG references.
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="text-center p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-primary-600">3</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  Fix & Monitor
                </h3>
                <p className="text-slate-600">
                  Follow our step-by-step guidance to fix issues, then set up monitoring to stay compliant over time.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Why Choose AccessiCheck?
            </h2>
            <p className="text-xl text-slate-600">
              Built for developers, designed for compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Lightning Fast Scans
                </h3>
                <p className="text-slate-600">
                  Get results in seconds, not hours. Our optimized scanner can analyze entire sites quickly.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  WCAG 2.1 Compliant
                </h3>
                <p className="text-slate-600">
                  Test against the latest WCAG 2.1 Level AA and AAA standards to meet legal requirements.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <BarChart className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Detailed Analytics
                </h3>
                <p className="text-slate-600">
                  Track your accessibility score over time and monitor improvements with beautiful charts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-600">
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <PricingCard
              plan={PLANS.free}
              onSelect={() => navigate('/signup')}
            />
            <PricingCard
              plan={PLANS.starter}
              isPopular
              onSelect={() => navigate('/signup')}
            />
            <PricingCard
              plan={PLANS.professional}
              onSelect={() => navigate('/signup')}
            />
            <PricingCard
              plan={PLANS.agency}
              onSelect={() => navigate('/signup')}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-slate-900">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Make Your Website Accessible?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Start scanning for free. No credit card required.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/signup')}
            className="bg-white text-primary-600 hover:bg-slate-100"
          >
            Get Started Free
          </Button>
        </div>
      </section>
    </div>
  );
}
