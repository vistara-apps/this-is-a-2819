import { Market, Tweet, Analysis } from '../types';

export const mockMarkets: Market[] = [
  {
    marketId: 'market-1',
    title: 'Will Bitcoin hit $100k by end of 2024?',
    description: 'Bitcoin reaching $100,000 USD by December 31, 2024',
    outcome: 'Yes',
    probability: 0.67,
    volume: 2500000,
    liquidity: 450000,
    lastPrice: 0.67,
    createdAt: '2024-01-15T10:00:00Z',
    lastUpdatedAt: '2024-01-20T14:30:00Z'
  },
  {
    marketId: 'market-2',
    title: 'Will AI achieve AGI in 2024?',
    description: 'Artificial General Intelligence achieved by any company in 2024',
    outcome: 'No',
    probability: 0.23,
    volume: 1800000,
    liquidity: 320000,
    lastPrice: 0.23,
    createdAt: '2024-01-10T09:00:00Z',
    lastUpdatedAt: '2024-01-20T16:45:00Z'
  },
  {
    marketId: 'market-3',
    title: 'Will SpaceX land humans on Mars by 2026?',
    description: 'SpaceX successfully lands humans on Mars surface by end of 2026',
    outcome: 'Yes',
    probability: 0.42,
    volume: 3200000,
    liquidity: 580000,
    lastPrice: 0.42,
    createdAt: '2024-01-05T11:30:00Z',
    lastUpdatedAt: '2024-01-20T13:20:00Z'
  }
];

export const mockTweets: Tweet[] = [
  {
    tweetId: 'tweet-1',
    authorId: 'user-1',
    text: '@PolymarketPundit what do you think about the Bitcoin $100k market?',
    createdAt: '2024-01-20T15:30:00Z',
    responseGenerated: false,
    author: {
      username: 'cryptowhale',
      displayName: 'Crypto Whale 🐋',
      avatar: '🐋'
    }
  },
  {
    tweetId: 'tweet-2',
    authorId: 'user-2',
    text: '@PolymarketPundit deep dive please!',
    createdAt: '2024-01-20T14:15:00Z',
    responseGenerated: true,
    author: {
      username: 'marketfan',
      displayName: 'Market Fan',
      avatar: '📊'
    }
  }
];

export const wittyResponses = [
  "Well, well, well... let me consult my crystal ball (aka historical data) 🔮",
  "Hold onto your hats folks, we're diving into the probability matrix! 🎩",
  "Time to crunch some numbers and sprinkle in some market wisdom ✨",
  "Buckle up buttercup, we're about to analyze this market like it owes us money! 💰",
  "Let me put on my fortune teller hat and decode these market signals 🎭"
];

export const generateWittyAnalysis = (market: Market): string => {
  const responses = [
    `Looking at "${market.title}" - with a ${(market.probability * 100).toFixed(1)}% probability, this market is ${market.probability > 0.7 ? 'hotter than a jalapeño in July!' : market.probability < 0.3 ? 'colder than my ex\'s heart ❄️' : 'sitting in the uncertainty zone like a cat deciding whether to knock something off a table 🐱'} Volume of $${(market.volume / 1000000).toFixed(1)}M suggests ${market.volume > 2000000 ? 'everyone and their grandmother is betting on this!' : 'modest interest, like a quiet library on a Sunday'}`,
    
    `Market Analysis Alert! 🚨 "${market.title}" is currently at ${(market.probability * 100).toFixed(1)}% - ${market.probability > 0.6 ? 'Looking more likely than finding parking at the mall during Christmas!' : market.probability < 0.4 ? 'About as likely as me understanding TikTok dances' : 'Balanced on a knife\'s edge like a circus performer!'} With $${(market.liquidity / 1000).toFixed(0)}k in liquidity, ${market.liquidity > 400000 ? 'this market\'s got more juice than a trendy smoothie bar!' : 'liquidity is tighter than skinny jeans after Thanksgiving dinner'}`,
    
    `Beep boop! 🤖 Market "${market.title}" probability check: ${(market.probability * 100).toFixed(1)}%. ${market.probability > 0.8 ? 'This is more certain than pineapple pizza debates starting arguments!' : market.probability < 0.2 ? 'Less likely than getting a straight answer from a politician' : 'More uncertain than the weather forecast!'} Trading volume: $${(market.volume / 1000000).toFixed(1)}M - ${market.volume > 3000000 ? 'Busier than a one-legged cat in a sandbox!' : 'Steady as she goes, captain!'}`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};