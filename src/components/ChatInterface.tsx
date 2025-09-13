import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { BotMessage } from '../types';
import { mockMarkets, generateWittyAnalysis, wittyResponses } from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';

interface ChatInterfaceProps {
  className?: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ className = '' }) => {
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hey there! I'm Polymarket Pundit 🎭 Ask me about any prediction market or say 'deep dive' for a random market analysis!",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateTyping = async (responseText: string, analysis?: any, market?: any) => {
    setIsTyping(true);
    
    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const newMessage: BotMessage = {
      id: uuidv4(),
      type: 'bot',
      content: responseText,
      timestamp: new Date().toISOString(),
      analysis,
      market
    };
    
    setMessages(prev => [...prev, newMessage]);
    setIsTyping(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: BotMessage = {
      id: uuidv4(),
      type: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    const userInput = inputValue.toLowerCase();
    setInputValue('');

    // Generate bot response based on input
    if (userInput.includes('deep dive') || userInput.includes('analysis')) {
      const randomMarket = mockMarkets[Math.floor(Math.random() * mockMarkets.length)];
      const analysis = generateWittyAnalysis(randomMarket);
      const intro = wittyResponses[Math.floor(Math.random() * wittyResponses.length)];
      
      await simulateTyping(`${intro}\n\n${analysis}`, { type: 'deep', content: analysis }, randomMarket);
    } else if (userInput.includes('bitcoin') || userInput.includes('btc')) {
      const btcMarket = mockMarkets.find(m => m.title.toLowerCase().includes('bitcoin'));
      if (btcMarket) {
        const analysis = generateWittyAnalysis(btcMarket);
        await simulateTyping(analysis, { type: 'quick', content: analysis }, btcMarket);
      }
    } else if (userInput.includes('ai') || userInput.includes('agi')) {
      const aiMarket = mockMarkets.find(m => m.title.toLowerCase().includes('ai'));
      if (aiMarket) {
        const analysis = generateWittyAnalysis(aiMarket);
        await simulateTyping(analysis, { type: 'quick', content: analysis }, aiMarket);
      }
    } else if (userInput.includes('mars') || userInput.includes('spacex')) {
      const marsMarket = mockMarkets.find(m => m.title.toLowerCase().includes('mars'));
      if (marsMarket) {
        const analysis = generateWittyAnalysis(marsMarket);
        await simulateTyping(analysis, { type: 'quick', content: analysis }, marsMarket);
      }
    } else {
      const responses = [
        "Hmm, let me think about that... 🤔 Try asking about Bitcoin, AI, SpaceX, or say 'deep dive' for a random market analysis!",
        "That's an interesting question! I'm currently focused on the hot markets. Ask me about crypto, AI, or space exploration! 🚀",
        "My crystal ball is a bit cloudy on that one 🔮 How about we talk about some trending prediction markets instead?",
        "I'm like a GPS for prediction markets - I work best when you give me a destination! Try 'Bitcoin', 'AI', or 'deep dive'! 🗺️"
      ];
      
      await simulateTyping(responses[Math.floor(Math.random() * responses.length)]);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-surface rounded-lg shadow-card ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">Polymarket Pundit</h3>
          <p className="text-sm text-text-secondary">Your witty market analyst</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.type === 'bot' && (
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-lg p-3 ${
              message.type === 'user' 
                ? 'bg-primary text-white ml-12' 
                : 'bg-gray-700 text-text-primary'
            }`}>
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.market && (
                <div className="mt-3 p-3 bg-bg rounded border border-gray-600">
                  <h4 className="font-semibold text-accent mb-2">{message.market.title}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-text-secondary">Probability:</span>
                      <span className="ml-2 text-text-primary">{(message.market.probability * 100).toFixed(1)}%</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Volume:</span>
                      <span className="ml-2 text-text-primary">${(message.market.volume / 1000000).toFixed(1)}M</span>
                    </div>
                  </div>
                </div>
              )}
              <p className="text-xs text-text-secondary mt-2">
                {new Date(message.timestamp).toLocaleTimeString()}
              </p>
            </div>
            {message.type === 'user' && (
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-gray-700 text-text-primary rounded-lg p-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about a market or say 'deep dive'..."
            className="flex-1 bg-bg border border-gray-600 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={isTyping || !inputValue.trim()}
            className="bg-primary hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};