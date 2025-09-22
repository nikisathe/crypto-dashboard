import React, { useState, useEffect } from 'react';
import { fetchCoinDetails } from '../services/coingeckoService';
import { formatCurrency, formatLargeNumber, formatPercentage } from '../utils/formatter';
import Spinner from './Spinner';
import XIcon from './icons/XIcon';

const CoinDetailModal = ({ coinId, onClose }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchCoinDetails(coinId);
                setDetails(data);
            } catch (err) {
                setError('Failed to fetch coin details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadDetails();
    }, [coinId]);

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <XIcon className="h-6 w-6" />
                </button>
                {loading && (
                    <div className="h-96 flex justify-center items-center">
                        <Spinner />
                    </div>
                )}
                {error && (
                    <div className="h-96 flex justify-center items-center text-red-400">
                        {error}
                    </div>
                )}
                {details && (
                    <div className="p-6 sm:p-8">
                        <div className="flex items-center mb-6">
                            <img src={details.image.large} alt={details.name} className="h-16 w-16 mr-4" />
                            <div>
                                <h2 className="text-3xl font-bold text-white">
                                    {details.name} 
                                    <span className="text-xl text-gray-400 uppercase">
                                        {details.symbol}
                                    </span>
                                </h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 text-center">
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-sm text-gray-400">Price</p>
                                <p className="text-xl font-semibold text-white">
                                    {formatCurrency(details.market_data.current_price.usd)}
                                </p>
                            </div>
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-sm text-gray-400">Market Cap</p>
                                <p className="text-xl font-semibold text-white">
                                    {formatLargeNumber(details.market_data.market_cap.usd)}
                                </p>
                            </div>
                            <div className="bg-gray-700 p-4 rounded-lg">
                                <p className="text-sm text-gray-400">24h Change</p>
                                <p
                                    className={`text-xl font-semibold ${
                                        details.market_data.price_change_percentage_24h >= 0
                                            ? 'text-green-500'
                                            : 'text-red-500'
                                    }`}
                                >
                                    {formatPercentage(details.market_data.price_change_percentage_24h)}
                                </p>
                            </div>
                        </div>
                        
                        <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none">
                            <h3 className="text-xl font-semibold mb-2">About {details.name}</h3>
                            <div
                                className="text-gray-300" 
                                dangerouslySetInnerHTML={{ 
                                    __html: details.description.en.split('. ').slice(0,3).join('. ') + "." 
                                }}
                            />
                        </div>

                        <div className="mt-6 border-t border-gray-700 pt-4">
                            <h4 className="text-lg font-semibold mb-2 text-white">Links</h4>
                            <div className="flex flex-wrap gap-4">
                                {details.links.homepage[0] && (
                                    <a 
                                        href={details.links.homepage[0]} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-blue-400 hover:underline"
                                    >
                                        Website
                                    </a>
                                )}
                                {details.links.blockchain_site[0] && (
                                    <a 
                                        href={details.links.blockchain_site[0]} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-blue-400 hover:underline"
                                    >
                                        Explorer
                                    </a>
                                )}
                                {details.links.repos_url.github[0] && (
                                    <a 
                                        href={details.links.repos_url.github[0]} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-blue-400 hover:underline"
                                    >
                                        GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CoinDetailModal;
