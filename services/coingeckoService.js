
export async function apiFetch(endpoint) {
  const API_BASE_URL = 'https://api.coingecko.com/api/v3';
  const url = `${API_BASE_URL}${endpoint}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch: ${res.status}`);
  }
  return res.json();
}


export const fetchMarkets = (page = 1) =>
  apiFetch(`/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=${page}&sparkline=false`);


export const fetchTrending = () =>
  apiFetch('/search/trending').then((data) => data.coins);


export const fetchCoinDetails = (id) =>
  apiFetch(`/coins/${id}`);
