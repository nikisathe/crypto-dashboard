import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchMarkets, fetchTrending, fetchCoinDetails } from './services/coingeckoService';
import { useDebounce } from './hooks/useDebounce';
import HighlightCard from './components/HighlightCard';
import CoinTable from './components/CoinTable';
import CoinDetailModal from './components/CoinDetailModal';
import Pagination from './components/Pagination';
import SearchIcon from './components/icons/SearchIcon';

const App = () => {
  const [coins, setCoins] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'market_cap_rank', direction: 'ascending' });
  const [selectedCoinId, setSelectedCoinId] = useState(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const loadMarketData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const marketData = await fetchMarkets(page);
      setCoins(marketData);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch market data. Try again.');
    } finally {
      setLoading(false);
    }
  }, [page]);

  const loadTrendingData = useCallback(async () => {
    try {
      const trendingData = await fetchTrending();
      setTrending(trendingData);
    } catch (err) {
      console.error('Failed to fetch trending data:', err);
    }
  }, []);

  useEffect(() => { loadMarketData(); }, [loadMarketData]);
  useEffect(() => { loadTrendingData(); }, [loadTrendingData]);

  const filteredAndSortedCoins = useMemo(() => {
    let filtered = coins.filter(
      coin =>
        coin.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal == null) return 1;
        if (bVal == null) return -1;
        if (aVal < bVal) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [coins, debouncedSearchTerm, sortConfig]);

  const topGainers = useMemo(
    () => [...coins].sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)).slice(0, 5),
    [coins]
  );

  const topLosers = useMemo(
    () => [...coins].sort((a, b) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0)).slice(0, 5),
    [coins]
  );

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') direction = 'descending';
    setSortConfig({ key, direction });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight">Crypto Dashboard</h1>
          <p className="text-lg text-gray-400 mt-1">Live market data powered by CoinGecko</p>
        </header>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-white">Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <HighlightCard title="🔥 Trending" coins={trending.map(c => c.item)} />
            <HighlightCard title="🚀 Top Gainers (24h)" coins={topGainers} isGainers />
            <HighlightCard title="📉 Top Losers (24h)" coins={topLosers} isGainers={false} />
          </div>
        </section>

        <main className="bg-gray-800 rounded-lg shadow-xl p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <h2 className="text-2xl font-semibold text-white">All Coins</h2>
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name or symbol..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {error && (
            <div className="text-center p-8 bg-red-900/20 rounded-lg">
              <p className="text-red-400 mb-4">{error}</p>
              <button onClick={loadMarketData} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                Retry
              </button>
            </div>
          )}

          {!error && (
            <CoinTable coins={filteredAndSortedCoins} loading={loading} onSort={handleSort} sortConfig={sortConfig} onRowClick={setSelectedCoinId} />
          )}

          <Pagination currentPage={page} onPageChange={setPage} isDataLoaded={!loading && coins.length > 0} />
        </main>

        {selectedCoinId && <CoinDetailModal coinId={selectedCoinId} onClose={() => setSelectedCoinId(null)} />}
      </div>
    </div>
  );
};

export default App;
