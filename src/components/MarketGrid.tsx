import React from 'react';
import { MarketCard } from './MarketCard';
import { mockMarkets } from '../data/mockData';

interface MarketGridProps {
  className?: string;
}

export const MarketGrid: React.FC<MarketGridProps> = ({ className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <h2 className="text-xl font-bold text-text-primary">Active Markets</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockMarkets.map((market) => (
          <MarketCard
            key={market.marketId}
            market={market}
            variant="detailed"
          />
        ))}
      </div>
    </div>
  );
};