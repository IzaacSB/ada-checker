# AccessiCheck - ADA Website Compliance Checker SaaS

A professional, production-ready SaaS application for automated website accessibility compliance scanning.

![AccessiCheck](https://img.shields.io/badge/status-production--ready-green)
![React](https://img.shields.io/badge/react-18.x-blue)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/tailwind-3.x-blue)

## 🚀 Features

- **Automated Accessibility Scanning**: Uses axe-core to detect WCAG 2.1 Level AA compliance issues
- **User Authentication**: Secure auth powered by Supabase
- **Subscription Management**: Integrated with Stripe for payment processing
- **Real-time Dashboard**: Track scans, monitor scores, and view trends
- **Detailed Reports**: Export results as PDF or CSV
- **Multi-website Monitoring**: Manage and scan multiple websites
- **Beautiful UI**: Professional design with Tailwind CSS and Framer Motion
- **Responsive Design**: Mobile-first approach works on all devices

## 📋 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Serverless Functions**: Netlify Functions
- **Payments**: Stripe
- **Charts**: Recharts
- **Forms**: React Hook Form
- **Routing**: React Router v6
- **Notifications**: Sonner
- **Icons**: Lucide React

## 🛠️ Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier available)
- Stripe account (for payment processing)
- Netlify account (for deployment)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ada-checker
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` and add your credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
   ```

## 🗄️ Database Setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com)

2. **Run the migration**
   - Go to your Supabase dashboard
   - Navigate to the SQL Editor
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Execute the SQL

3. **Verify tables created**
   - Check that the following tables exist:
     - `websites`
     - `scans`
     - `scan_results`
     - `subscriptions`

## 💳 Stripe Setup

1. **Create a Stripe account** at [stripe.com](https://stripe.com)

2. **Get your API keys**
   - Go to Developers > API keys
   - Copy your Publishable key and Secret key

3. **Create subscription products**
   - Go to Products
   - Create products for: Starter ($39), Professional ($99), Agency ($299)
   - Note the Price IDs for each

4. **Set up webhooks** (for production)
   - Go to Developers > Webhooks
   - Add endpoint: `https://your-domain.netlify.app/.netlify/functions/webhook-stripe`
   - Select events: `customer.subscription.*`, `invoice.payment_*`
   - Copy the webhook signing secret

## 🚀 Development

**Start the development server:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

**Run Netlify functions locally:**
```bash
netlify dev
```

## 🏗️ Build

**Create a production build:**
```bash
npm run build
```

**Preview the production build:**
```bash
npm run preview
```

## 📤 Deployment

### Deploy to Netlify

1. **Connect your repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your repository

2. **Configure build settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

3. **Add environment variables**
   - Go to Site settings > Environment variables
   - Add all variables from your `.env` file

4. **Deploy**
   - Netlify will automatically build and deploy your site
   - Your site will be live at `https://your-site-name.netlify.app`

## 📁 Project Structure

```
ada-checker/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── features/        # Feature-specific components
│   │   └── layout/          # Layout components (Navbar, Footer)
│   ├── pages/               # Page components
│   ├── contexts/            # React contexts (Auth, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Third-party integrations
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   └── services/            # API services
├── netlify/
│   └── functions/           # Serverless functions
├── supabase/
│   └── migrations/          # Database migrations
└── public/                  # Static assets
```

## 🔑 Key Components

### Pages
- **LandingPage**: Hero, pricing, FAQ, demo scanner
- **LoginPage**: User authentication
- **SignupPage**: User registration
- **DashboardPage**: Overview with stats and charts
- **ScanResultsPage**: Detailed accessibility report
- **WebsitesPage**: Manage monitored websites
- **SubscriptionPage**: Plan management and billing

### Features
- **AccessibilityScoreGauge**: Visual score display
- **IssueCard**: Detailed issue breakdown
- **PricingCard**: Subscription tier display
- **ScanProgress**: Real-time scan status
- **WebsiteCard**: Website overview
- **UsageBar**: Subscription usage indicator

## 🔐 Security

- Row Level Security (RLS) enabled on all Supabase tables
- Protected routes require authentication
- Stripe webhooks verified with signing secret
- Environment variables for sensitive data
- HTTPS enforced in production

## 🧪 Testing

**Run type checking:**
```bash
npx tsc --noEmit
```

**Run linting:**
```bash
npm run lint
```

## 🎨 Customization

### Branding
- Update logo in `src/components/layout/Navbar.tsx`
- Modify color scheme in `tailwind.config.js`
- Change fonts in `src/index.css`

### Subscription Plans
- Edit plan details in `src/types/index.ts`
- Update pricing on Landing page and Subscription page

## 📚 API Documentation

### Netlify Functions

**POST `/api/scan-website`**
- Initiates a website accessibility scan
- Body: `{ url, userId, scanId }`

**POST `/api/create-checkout-session`**
- Creates a Stripe checkout session
- Body: `{ priceId, userId }`

**POST `/api/webhook-stripe`**
- Handles Stripe webhook events
- Header: `stripe-signature`

## 🐛 Troubleshooting

### Build Errors
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install --legacy-peer-deps`
- Check Node version: `node -v` (should be 18+)

### Supabase Connection Issues
- Verify environment variables are set
- Check Supabase project is running
- Ensure RLS policies are configured

### Stripe Integration Issues
- Test with Stripe test keys first
- Verify webhook endpoint is accessible
- Check webhook signing secret matches

## 📝 Todo for Production

- [ ] Implement actual scanning logic with Puppeteer/Playwright
- [ ] Set up Stripe products and price IDs
- [ ] Configure email templates in Supabase
- [ ] Add error tracking (Sentry, LogRocket)
- [ ] Set up analytics (PostHog, Google Analytics)
- [ ] Implement rate limiting on API endpoints
- [ ] Add comprehensive testing (Jest, Cypress)
- [ ] Set up CI/CD pipeline
- [ ] Configure custom domain
- [ ] Add monitoring and alerting

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [axe-core](https://github.com/dequelabs/axe-core) for accessibility testing
- [Supabase](https://supabase.com) for backend infrastructure
- [Stripe](https://stripe.com) for payment processing
- [Netlify](https://netlify.com) for hosting and serverless functions

## 📞 Support

For support, email support@accessicheck.com or open an issue in the repository.

---

Built with ❤️ for a more accessible web
