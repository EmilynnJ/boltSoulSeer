import React, { useEffect, useState } from 'react';
import { createConnectedAccount, getConnectedAccountStatus } from '../../lib/stripe';
import { Ban as Bank, CheckCircle, AlertCircle } from 'lucide-react';

const PayoutSetup = () => {
  const [accountStatus, setAccountStatus] = useState<{
    status: 'pending' | 'active' | 'incomplete' | null;
    accountLink?: string;
  }>({ status: null });

  useEffect(() => {
    checkAccountStatus();
  }, []);

  const checkAccountStatus = async () => {
    try {
      const status = await getConnectedAccountStatus();
      setAccountStatus(status);
    } catch (error) {
      console.error('Error checking account status:', error);
    }
  };

  const setupStripeAccount = async () => {
    try {
      const { accountLink } = await createConnectedAccount();
      window.location.href = accountLink;
    } catch (error) {
      console.error('Error creating Stripe account:', error);
    }
  };

  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
      <h2 className="text-2xl mb-6">Payout Settings</h2>

      {accountStatus.status === 'active' ? (
        <div className="flex items-center gap-4 text-green-500">
          <CheckCircle size={24} />
          <div>
            <p className="font-semibold">Your payout account is active</p>
            <p className="text-white/60">You will receive payments automatically</p>
          </div>
        </div>
      ) : accountStatus.status === 'incomplete' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-yellow-500">
            <AlertCircle size={24} />
            <div>
              <p className="font-semibold">Complete your account setup</p>
              <p className="text-white/60">Additional information is required</p>
            </div>
          </div>
          <button
            onClick={setupStripeAccount}
            className="btn-primary w-full"
          >
            Complete Setup
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-white/80">
            Set up your payout account to receive payments from readings.
          </p>
          <button
            onClick={setupStripeAccount}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Bank size={20} />
            Set Up Payouts
          </button>
        </div>
      )}

      <div className="mt-6 p-4 bg-black/40 rounded-lg">
        <h3 className="text-xl mb-2">Payout Information</h3>
        <ul className="space-y-2 text-white/80">
          <li>• Readers receive 80% of reading fees</li>
          <li>• Payouts are processed every 7 days</li>
          <li>• Minimum payout amount: $50</li>
          <li>• Supported countries: US, UK, CA, AU, EU</li>
        </ul>
      </div>
    </div>
  );
};

export default PayoutSetup;