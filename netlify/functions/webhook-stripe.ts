import { Handler, HandlerEvent } from '@netlify/functions';

/**
 * Netlify Function to handle Stripe webhooks
 * This handles subscription events like payment_succeeded, subscription_deleted, etc.
 */

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const sig = event.headers['stripe-signature'];

    if (!sig) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'No signature' }),
      };
    }

    // TODO: Implement Stripe webhook verification and handling
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    // const webhookEvent = stripe.webhooks.constructEvent(
    //   event.body,
    //   sig,
    //   process.env.STRIPE_WEBHOOK_SECRET
    // );
    //
    // Handle different event types:
    // - customer.subscription.created
    // - customer.subscription.updated
    // - customer.subscription.deleted
    // - invoice.payment_succeeded
    // - invoice.payment_failed

    return {
      statusCode: 200,
      body: JSON.stringify({ received: true }),
    };
  } catch (error) {
    console.error('Webhook error:', error);
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Webhook error' }),
    };
  }
};
