import React from 'react';
import { formatPercentage } from '../utils/formatter';
import Spinner from './Spinner';

const HighlightCard = ({ title, coins, isGainers }) => {
    return (
        <div className="bg-gray-800 rounded-lg shadow-lg p-4 h-full">
            <h3 className="text-lg font-bold mb-3 text-white">{title}</h3>
            {coins.length === 0 ? (
                <div className="h-48 flex items-center justify-center">
                    <Spinner />
                </div>
            ) : (
                <ul>
                    {coins.map((coin, index) => (
                        <li 
                            key={coin.id || index} 
                            className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0"
                        >
                            <div className="flex items-center">
                                <img 
                                    src={coin.image || coin.thumb} 
                                    alt={coin.name} 
                                    className="h-6 w-6 rounded-full mr-3"
                                />
                                <div>
                                    <span className="font-medium text-white">{coin.name}</span>
                                    <span className="text-xs text-gray-400 ml-2 uppercase">{coin.symbol}</span>
                                </div>
                            </div>

                            {isGainers !== undefined && coin.price_change_percentage_24h !== undefined && (
                                <span className={`font-semibold ${isGainers ? 'text-green-500' : 'text-red-500'}`}>
                                    {formatPercentage(coin.price_change_percentage_24h)}
                                </span>
                            )}

                            {isGainers === undefined && coin.market_cap_rank && (
                                <span className="text-sm text-gray-300">#{coin.market_cap_rank}</span>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HighlightCard;
