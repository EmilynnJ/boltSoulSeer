import { create } from 'zustand';
import { socket, connectSocket, disconnectSocket } from '../lib/socket';
import { stripePromise } from '../lib/stripe';

interface IntegrationState {
  isSocketConnected: boolean;
  connectToSocket: (userId: string) => void;
  disconnectFromSocket: () => void;
  initializePayment: (amount: number) => Promise<void>;
}

export const useIntegrationStore = create<IntegrationState>((set) => ({
  isSocketConnected: false,
  
  connectToSocket: (userId: string) => {
    connectSocket(userId);
    set({ isSocketConnected: true });
  },
  
  disconnectFromSocket: () => {
    disconnectSocket();
    set({ isSocketConnected: false });
  },
  
  initializePayment: async (amount: number) => {
    try {
      const stripe = await stripePromise;
      if (!stripe) throw new Error('Stripe failed to initialize');

      // Here you would typically make a call to your backend to create a payment intent
      // const response = await fetch('/api/create-payment-intent', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ amount })
      // });
      // const { clientSecret } = await response.json();
      
      // For now, we'll just log that payment initialization was attempted
      console.log('Payment initialization attempted for amount:', amount);
    } catch (error) {
      console.error('Payment initialization failed:', error);
      throw error;
    }
  }
}));