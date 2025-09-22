import React from 'react';
import { formatCurrency, formatLargeNumber, formatPercentage } from '../utils/formatter';
import CoinTableSkeleton from './CoinTableSkeleton';
import ArrowIcon from './icons/ArrowIcon';

const TableHeader = ({ title, sortKey, onSort, sortConfig, className = '' }) => {
    const isSorted = sortConfig.key === sortKey;
    const direction = sortConfig.direction;

    return (
        <th 
            scope="col" 
            className={`px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-600 transition-colors ${className}`}
            onClick={() => onSort(sortKey)}
        >
            <div className="flex items-center">
                <span>{title}</span>
                {isSorted && (
                    <ArrowIcon 
                        direction={direction === 'ascending' ? 'up' : 'down'} 
                        className="ml-2 h-4 w-4"
                    />
                )}
            </div>
        </th>
    );
};

const CoinTable = ({ coins, loading, onSort, sortConfig, onRowClick }) => {
    if (loading) {
        return <CoinTableSkeleton />;
    }

    if (coins.length === 0) {
        return (
            <div className="text-center py-10 text-gray-400">
                No coins found. Try adjusting your search.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-700">
                    <tr>
                        <TableHeader 
                            title="#" 
                            sortKey="market_cap_rank" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                        />
                        <TableHeader 
                            title="Coin" 
                            sortKey="name" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                        />
                        <TableHeader 
                            title="Price" 
                            sortKey="current_price" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                        />
                        <TableHeader 
                            title="24h %" 
                            sortKey="price_change_percentage_24h" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                        />
                        <TableHeader 
                            title="Market Cap" 
                            sortKey="market_cap" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                            className="hidden sm:table-cell" 
                        />
                        <TableHeader 
                            title="Volume (24h)" 
                            sortKey="total_volume" 
                            onSort={onSort} 
                            sortConfig={sortConfig} 
                            className="hidden lg:table-cell" 
                        />
                    </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                    {coins.map((coin) => (
                        <tr 
                            key={coin.id} 
                            className="hover:bg-gray-700/50 cursor-pointer transition-colors" 
                            onClick={() => onRowClick(coin.id)}
                        >
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                {coin.market_cap_rank}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 h-8 w-8">
                                        <img 
                                            className="h-8 w-8 rounded-full" 
                                            src={coin.image} 
                                            alt={coin.name} 
                                        />
                                    </div>
                                    <div className="ml-4">
                                        <div className="text-sm font-medium text-white">
                                            {coin.name}
                                        </div>
                                        <div className="text-sm text-gray-400 uppercase">
                                            {coin.symbol}
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
                                {formatCurrency(coin.current_price)}
                            </td>
                            <td 
                                className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                                    coin.price_change_percentage_24h >= 0
                                        ? 'text-green-500'
                                        : 'text-red-500'
                                }`}
                            >
                                {formatPercentage(coin.price_change_percentage_24h)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 hidden sm:table-cell">
                                {formatLargeNumber(coin.market_cap)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 hidden lg:table-cell">
                                {formatLargeNumber(coin.total_volume)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CoinTable;
