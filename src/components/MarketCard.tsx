import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { Market } from '../types';

interface MarketCardProps {
  market: Market;
  variant?: 'summary' | 'detailed';
  className?: string;
}

export const MarketCard: React.FC<MarketCardProps> = ({ 
  market, 
  variant = 'summary', 
  className = '' 
}) => {
  const probabilityColor = market.probability > 0.6 ? 'text-green-400' : 
                          market.probability < 0.4 ? 'text-red-400' : 'text-yellow-400';
  
  const ProbabilityIcon = market.probability > 0.5 ? TrendingUp : TrendingDown;

  return (
    <div className={`bg-surface rounded-lg p-4 border border-gray-700 hover:border-primary/50 transition-colors ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-2 leading-snug">
            {market.title}
          </h3>
          
          {variant === 'detailed' && (
            <p className="text-sm text-text-secondary mb-3 line-clamp-2">
              {market.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-sm">
            <div className={`flex items-center gap-1 ${probabilityColor}`}>
              <ProbabilityIcon className="w-4 h-4" />
              <span className="font-medium">{(market.probability * 100).toFixed(1)}%</span>
            </div>
            
            <div className="flex items-center gap-1 text-text-secondary">
              <DollarSign className="w-4 h-4" />
              <span>${(market.volume / 1000000).toFixed(1)}M</span>
            </div>
            
            {variant === 'detailed' && (
              <div className="flex items-center gap-1 text-text-secondary">
                <Users className="w-4 h-4" />
                <span>${(market.liquidity / 1000).toFixed(0)}k</span>
              </div>
            )}
          </div>
          
          {variant === 'detailed' && (
            <div className="mt-3 pt-3 border-t border-gray-700">
              <div className="flex justify-between text-xs text-text-secondary">
                <span>Last updated</span>
                <span>{new Date(market.lastUpdatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="text-right">
          <div className="text-xs text-text-secondary mb-1">Last Price</div>
          <div className={`text-lg font-bold ${probabilityColor}`}>
            ${market.lastPrice.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};