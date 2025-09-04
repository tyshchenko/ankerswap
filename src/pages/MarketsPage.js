var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;

var useAuth = require('../context/AuthContext').useAuth;

function MarketsPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var marketsState = useState([]);
  var markets = marketsState[0];
  var setMarkets = marketsState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var selectedCategoryState = useState('all');
  var selectedCategory = selectedCategoryState[0];
  var setSelectedCategory = selectedCategoryState[1];

  var sortByState = useState('volume');
  var sortBy = sortByState[0];
  var setSortBy = sortByState[1];

  var searchState = useState('');
  var search = searchState[0];
  var setSearch = searchState[1];

  useEffect(function() {
    // Simulate market data - in real app this would be an API call
    setTimeout(function() {
      var mockMarkets = [
        { 
          symbol: 'BTC/USD', 
          name: 'Bitcoin', 
          price: 43285.67, 
          change24h: 2.45, 
          volume24h: 28547892156, 
          marketCap: 847392847563,
          category: 'major'
        },
        { 
          symbol: 'ETH/USD', 
          name: 'Ethereum', 
          price: 2687.34, 
          change24h: -1.23, 
          volume24h: 15234567890, 
          marketCap: 323847563829,
          category: 'major'
        },
        { 
          symbol: 'BNB/USD', 
          name: 'BNB', 
          price: 315.89, 
          change24h: 0.87, 
          volume24h: 1847392856, 
          marketCap: 48593726485,
          category: 'major'
        },
        { 
          symbol: 'XRP/USD', 
          name: 'XRP', 
          price: 0.6234, 
          change24h: 4.12, 
          volume24h: 2847392856, 
          marketCap: 34859372648,
          category: 'major'
        },
        { 
          symbol: 'SOL/USD', 
          name: 'Solana', 
          price: 98.45, 
          change24h: -2.67, 
          volume24h: 1234567890, 
          marketCap: 43859372648,
          category: 'altcoin'
        },
        { 
          symbol: 'ADA/USD', 
          name: 'Cardano', 
          price: 0.4523, 
          change24h: 1.89, 
          volume24h: 847392856, 
          marketCap: 15938475639,
          category: 'altcoin'
        },
        { 
          symbol: 'DOGE/USD', 
          name: 'Dogecoin', 
          price: 0.0847, 
          change24h: 5.67, 
          volume24h: 1847392856, 
          marketCap: 12485937264,
          category: 'meme'
        },
        { 
          symbol: 'AVAX/USD', 
          name: 'Avalanche', 
          price: 36.78, 
          change24h: -0.34, 
          volume24h: 567890123, 
          marketCap: 13859372648,
          category: 'altcoin'
        },
        { 
          symbol: 'MATIC/USD', 
          name: 'Polygon', 
          price: 0.8934, 
          change24h: 3.21, 
          volume24h: 739485726, 
          marketCap: 8394857263,
          category: 'altcoin'
        },
        { 
          symbol: 'DOT/USD', 
          name: 'Polkadot', 
          price: 7.23, 
          change24h: -1.45, 
          volume24h: 394857263, 
          marketCap: 9485726384,
          category: 'altcoin'
        }
      ];
      setMarkets(mockMarkets);
      setLoading(false);
    }, 1000);
  }, []);

  var formatPrice = function(price) {
    if (price >= 1) {
      return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } else {
      return '$' + price.toFixed(4);
    }
  };

  var formatVolume = function(volume) {
    if (volume >= 1e9) {
      return '$' + (volume / 1e9).toFixed(2) + 'B';
    } else if (volume >= 1e6) {
      return '$' + (volume / 1e6).toFixed(2) + 'M';
    } else if (volume >= 1e3) {
      return '$' + (volume / 1e3).toFixed(2) + 'K';
    } else {
      return '$' + volume.toFixed(2);
    }
  };

  var formatMarketCap = function(marketCap) {
    if (marketCap >= 1e12) {
      return '$' + (marketCap / 1e12).toFixed(2) + 'T';
    } else if (marketCap >= 1e9) {
      return '$' + (marketCap / 1e9).toFixed(2) + 'B';
    } else if (marketCap >= 1e6) {
      return '$' + (marketCap / 1e6).toFixed(2) + 'M';
    } else {
      return '$' + (marketCap / 1e3).toFixed(2) + 'K';
    }
  };

  var getChangeClass = function(change) {
    return change >= 0 ? 'price-up' : 'price-down';
  };

  var getChangeIcon = function(change) {
    return change >= 0 ? '↗' : '↘';
  };

  var filteredMarkets = markets
    .filter(function(market) {
      var matchesCategory = selectedCategory === 'all' || market.category === selectedCategory;
      var matchesSearch = market.name.toLowerCase().indexOf(search.toLowerCase()) !== -1 || 
                         market.symbol.toLowerCase().indexOf(search.toLowerCase()) !== -1;
      return matchesCategory && matchesSearch;
    })
    .sort(function(a, b) {
      if (sortBy === 'price') return b.price - a.price;
      if (sortBy === 'change') return b.change24h - a.change24h;
      if (sortBy === 'volume') return b.volume24h - a.volume24h;
      if (sortBy === 'marketCap') return b.marketCap - a.marketCap;
      return 0;
    });

  var categories = [
    { key: 'all', name: 'All Markets' },
    { key: 'major', name: 'Major Coins' },
    { key: 'altcoin', name: 'Altcoins' },
    { key: 'meme', name: 'Meme Coins' }
  ];

  var sortOptions = [
    { key: 'volume', name: '24h Volume' },
    { key: 'marketCap', name: 'Market Cap' },
    { key: 'price', name: 'Price' },
    { key: 'change', name: '24h Change' }
  ];

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-300' }, 'Loading market data...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    // Header
    React.createElement('div', { className: 'mb-8' },
      React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' }, 'Crypto Markets'),
      React.createElement('p', { className: 'text-gray-300' },
        'Real-time cryptocurrency prices, market caps, and trading volumes'
      )
    ),

    // Filters and Search
    React.createElement('div', { className: 'card mb-6' },
      React.createElement('div', { className: 'card-body' },
        React.createElement('div', { className: 'flex flex-col md:flex-row gap-4 items-center justify-between' },
          // Search
          React.createElement('div', { className: 'w-full md:w-auto' },
            React.createElement('input', {
              type: 'text',
              value: search,
              onChange: function(e) { setSearch(e.target.value); },
              placeholder: 'Search cryptocurrencies...',
              className: 'form-input w-full md:w-64'
            })
          ),
          
          // Filters
          React.createElement('div', { className: 'flex gap-4 w-full md:w-auto market-filters' },
            // Category Filter
            React.createElement('select', {
              value: selectedCategory,
              onChange: function(e) { setSelectedCategory(e.target.value); },
              className: 'form-input'
            },
              categories.map(function(category) {
                return React.createElement('option', { key: category.key, value: category.key }, category.name);
              })
            ),
            
            // Sort Filter
            React.createElement('select', {
              value: sortBy,
              onChange: function(e) { setSortBy(e.target.value); },
              className: 'form-input'
            },
              sortOptions.map(function(option) {
                return React.createElement('option', { key: option.key, value: option.key }, 'Sort by ' + option.name);
              })
            )
          )
        )
      )
    ),

    // Market Data Table
    React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'table-responsive' },
        React.createElement('table', { className: 'w-full' },
          React.createElement('thead', null,
            React.createElement('tr', { className: 'border-b border-slate-600' },
              React.createElement('th', { className: 'text-left py-4 px-4 text-gray-300 font-semibold' }, '#'),
              React.createElement('th', { className: 'text-left py-4 px-4 text-gray-300 font-semibold' }, 'Name'),
              React.createElement('th', { className: 'text-right py-4 px-4 text-gray-300 font-semibold' }, 'Price'),
              React.createElement('th', { className: 'text-right py-4 px-4 text-gray-300 font-semibold' }, '24h Change'),
              React.createElement('th', { className: 'text-right py-4 px-4 text-gray-300 font-semibold' }, '24h Volume'),
              React.createElement('th', { className: 'text-right py-4 px-4 text-gray-300 font-semibold hidden-mobile' }, 'Market Cap'),
              React.createElement('th', { className: 'text-center py-4 px-4 text-gray-300 font-semibold' }, 'Action')
            )
          ),
          React.createElement('tbody', null,
            filteredMarkets.map(function(market, index) {
              return React.createElement('tr', { 
                key: market.symbol, 
                className: 'border-b border-slate-700 hover:bg-slate-700 transition-colors'
              },
                React.createElement('td', { className: 'py-4 px-4 text-gray-400' }, index + 1),
                React.createElement('td', { className: 'py-4 px-4' },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement('div', { 
                      className: 'crypto-icon ' + market.symbol.split('/')[0].toLowerCase() + ' w-8 h-8 mr-3 text-xs'
                    }, market.symbol.split('/')[0]),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-semibold text-white trading-pair' }, market.symbol),
                      React.createElement('div', { className: 'text-sm text-gray-400' }, market.name)
                    )
                  )
                ),
                React.createElement('td', { className: 'py-4 px-4 text-right' },
                  React.createElement('span', { className: 'price-display text-white' }, formatPrice(market.price))
                ),
                React.createElement('td', { className: 'py-4 px-4 text-right' },
                  React.createElement('span', { className: 'change-indicator ' + getChangeClass(market.change24h) },
                    getChangeIcon(market.change24h) + ' ' + Math.abs(market.change24h).toFixed(2) + '%'
                  )
                ),
                React.createElement('td', { className: 'py-4 px-4 text-right text-gray-300' }, formatVolume(market.volume24h)),
                React.createElement('td', { className: 'py-4 px-4 text-right text-gray-300 hidden-mobile' }, formatMarketCap(market.marketCap)),
                React.createElement('td', { className: 'py-4 px-4 text-center' },
                  auth.isAuthenticated ? React.createElement(Link, {
                    to: '/trade/buy',
                    className: 'btn btn-primary text-sm px-3 py-1'
                  }, 'Trade') : React.createElement(Link, {
                    to: '/login',
                    className: 'btn btn-outline text-sm px-3 py-1'
                  }, 'Login')
                )
              );
            })
          )
        )
      )
    ),

    // Market Stats
    React.createElement('div', { className: 'mt-8 grid grid-cols-1 md:grid-cols-3 gap-6' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white mb-2' }, 'Total Market Cap'),
          React.createElement('p', { className: 'portfolio-value' }, '$2.14T'),
          React.createElement('p', { className: 'text-sm price-up' }, '↗ +2.34% (24h)')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white mb-2' }, '24h Volume'),
          React.createElement('p', { className: 'portfolio-value' }, '$89.2B'),
          React.createElement('p', { className: 'text-sm price-down' }, '↘ -5.67% (24h)')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white mb-2' }, 'BTC Dominance'),
          React.createElement('p', { className: 'portfolio-value' }, '52.8%'),
          React.createElement('p', { className: 'text-sm price-neutral' }, '→ +0.12% (24h)')
        )
      )
    )
  );
}

module.exports = MarketsPage;