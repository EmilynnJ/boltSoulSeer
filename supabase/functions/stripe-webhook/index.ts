import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { stripe } from '../_shared/stripe.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

serve(async (req) => {
  try {
    const signature = req.headers.get('stripe-signature');
    if (!signature) {
      return new Response('No signature', { status: 400 });
    }

    const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    if (!webhookSecret) {
      return new Response('Webhook secret not configured', { status: 500 });
    }

    const body = await req.text();
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        // Update user balance
        await supabase
          .from('user_balances')
          .upsert({
            user_id: paymentIntent.metadata.userId,
            balance: paymentIntent.amount / 100, // Convert from cents to dollars
            last_updated: new Date().toISOString()
          });
        break;

      case 'account.updated':
        const account = event.data.object;
        // Update reader's Stripe account status
        await supabase
          .from('reader_stripe_accounts')
          .update({
            status: account.payouts_enabled ? 'active' : 'pending',
            updated_at: new Date().toISOString()
          })
          .eq('stripe_account_id', account.id);
        break;

      // Add more event handlers as needed
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400 }
    );
  }
});