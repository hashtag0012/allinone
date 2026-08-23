'use client';

import React, { createContext, useContext } from 'react';
import { useMarketplaceStore } from './StoreContext';

const MarketplaceContext = createContext<ReturnType<typeof useMarketplaceStore> | null>(null);

export const MarketplaceProvider = ({ children }: { children: React.ReactNode }) => {
  const store = useMarketplaceStore();
  return (
    <MarketplaceContext.Provider value={store}>
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used within MarketplaceProvider');
  return ctx;
};
