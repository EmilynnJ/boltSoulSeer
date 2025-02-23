import React, { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { DollarSign } from 'lucide-react';

const PRESET_AMOUNTS = [10, 25, 50, 100];

const AddBalance: React.FC = () => {
  const [amount, setAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-black/60 backdrop-blur-sm rounded-lg p-6">
      <h2 className="text-3xl mb-6">Add Balance</h2>
      
      <div className="mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              className={`p-4 rounded-lg flex items-center justify-center gap-2 ${
                amount === preset
                  ? 'bg-pink-600 text-white'
                  : 'bg-black/40 text-white/70 hover:bg-pink-600/20'
              }`}
              onClick={() => {
                setAmount(preset);
                setCustomAmount('');
              }}
            >
              <DollarSign size={20} />
              {preset}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="number"
            placeholder="Custom amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setAmount(parseFloat(e.target.value) || 0);
            }}
            className="w-full p-4 pl-12 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
          />
          <DollarSign
            size={20}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <PaymentElement />
        <button
          type="submit"
          disabled={isProcessing || !stripe || !elements || amount < 5}
          className="w-full btn-primary mt-6"
        >
          {isProcessing ? 'Processing...' : `Add $${amount.toFixed(2)}`}
        </button>
      </form>

      <p className="text-white/60 text-sm text-center mt-4">
        Minimum balance of $5 required to start a reading
      </p>
    </div>
  );
};