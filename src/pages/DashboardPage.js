var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;

var useAuth = require('../context/AuthContext').useAuth;

function DashboardPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var transactionsState = useState([]);
  var transactions = transactionsState[0];
  var setTransactions = transactionsState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var pricesState = useState({});
  var prices = pricesState[0];
  var setPrices = pricesState[1];

  useEffect(function() {
    // Fetch recent transactions
    auth.api.get('/trading/transactions?limit=5')
      .then(function(response) {
        setTransactions(response.data.transactions);
      })
      .catch(function(error) {
        console.error('Failed to fetch transactions:', error);
      });

    // Fetch current prices
    auth.api.get('/prices')
      .then(function(response) {
        setPrices(response.data.prices);
      })
      .catch(function(error) {
        console.error('Failed to fetch prices:', error);
      })
      .finally(function() {
        setLoading(false);
      });
  }, []);

  var quickActions = [
    { title: 'Spot Trading', href: '/trade/buy', icon: '📈', color: 'bg-green-900 text-green-400' },
    { title: 'P2P Trading', href: '/trade/sell', icon: '🔄', color: 'bg-blue-900 text-blue-400' },
    { title: 'Wallet', href: '/wallets', icon: '💼', color: 'bg-slate-700 text-slate-300' },
    { title: 'Funding', href: '/bank', icon: '🏦', color: 'bg-purple-900 text-purple-400' },
    { title: 'Earn', href: '/referrals', icon: '💰', color: 'bg-yellow-900 text-yellow-400' },
    { title: 'Trade History', href: '/stats', icon: '📊', color: 'bg-gray-700 text-gray-300' }
  ];

  var formatCurrency = function(amount) {
    return 'R' + parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 });
  };

  var formatDate = function(dateString) {
    return new Date(dateString).toLocaleDateString('en-ZA');
  };

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading dashboard...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    // Welcome Section
    React.createElement('div', { className: 'mb-8' },
      React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' },
        'Portfolio Overview - ' + auth.user.full_name.split(' ')[0]
      ),
      React.createElement('p', { className: 'text-gray-300' },
        'Advanced crypto trading dashboard with real-time market data and portfolio analytics.'
      ),
      !auth.user.is_verified && React.createElement('div', { className: 'mt-4 p-4 bg-yellow-100 rounded-lg' },
        React.createElement('div', { className: 'flex items-center' },
          React.createElement('span', { className: 'text-yellow-600 text-xl mr-3' }, '⚠️'),
          React.createElement('div', null,
            React.createElement('h3', { className: 'font-medium text-yellow-800' }, 'Age Verification Required'),
            React.createElement('p', { className: 'text-sm text-yellow-700 mt-1' },
              'Complete age verification to start trading cryptocurrencies.'
            ),
            React.createElement(Link, { 
              to: '/verify-age', 
              className: 'btn btn-primary mt-3',
              style: { fontSize: '0.875rem', padding: '0.5rem 1rem' }
            }, 'Verify Now')
          )
        )
      )
    ),

    // Quick Actions
    React.createElement('div', { className: 'mb-8' },
      React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-4' }, 'Quick Actions'),
      React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4' },
        quickActions.map(function(action) {
          return React.createElement(Link, {
            key: action.title,
            to: action.href,
            className: 'card p-4 text-center mobile-text-center animate-slide-up'
          },
            React.createElement('div', { 
              className: 'w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-xl glass-card ' + action.color
            }, action.icon),
            React.createElement('h3', { className: 'font-medium text-gray-900 text-sm' }, action.title)
          );
        })
      )
    ),

    React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
      // Current Prices
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h2', { className: 'text-lg font-semibold' }, 'Current Prices')
        ),
        React.createElement('div', { className: 'card-body' },
          Object.keys(prices).length > 0 ? Object.keys(prices).slice(0, 6).map(function(currency) {
            var price = prices[currency];
            var changeColor = price.change_24h >= 0 ? 'text-green-600' : 'text-red-600';
            var changeIcon = price.change_24h >= 0 ? '↗' : '↘';
            
            return React.createElement('div', { 
              key: currency, 
              className: 'flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0'
            },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement('div', { 
                  className: 'crypto-icon ' + currency.toLowerCase() + ' w-8 h-8 mr-3 text-xs'
                }, currency),
                React.createElement('span', { className: 'font-medium' }, currency)
              ),
              React.createElement('div', { className: 'text-right' },
                React.createElement('div', { className: 'font-semibold' }, formatCurrency(price.bp)),
                React.createElement('div', { className: 'text-sm ' + changeColor },
                  changeIcon + ' ' + Math.abs(price.change_24h).toFixed(1) + '%'
                )
              )
            );
          }) : React.createElement('p', { className: 'text-gray-500 text-center py-4' }, 'Loading prices...')
        )
      ),

      // Recent Transactions
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header flex justify-between items-center' },
          React.createElement('h2', { className: 'text-lg font-semibold' }, 'Recent Transactions'),
          React.createElement(Link, { to: '/stats', className: 'text-blue-600 text-sm hover:underline' }, 'View All')
        ),
        React.createElement('div', { className: 'card-body' },
          transactions.length > 0 ? transactions.map(function(tx) {
            var typeColor = tx.type === 'buy' ? 'text-green-600' : 'text-red-600';
            var typeIcon = tx.type === 'buy' ? '📈' : '📉';
            var statusColor = {
              'pending': 'bg-yellow-100 text-yellow-800',
              'confirmed': 'bg-green-100 text-green-800',
              'failed': 'bg-red-100 text-red-800'
            }[tx.status];

            return React.createElement('div', { 
              key: tx.id, 
              className: 'flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0'
            },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement('span', { className: 'text-xl mr-3' }, typeIcon),
                React.createElement('div', null,
                  React.createElement('div', { className: 'font-medium' },
                    tx.type.charAt(0).toUpperCase() + tx.type.slice(1) + ' ' + tx.currency
                  ),
                  React.createElement('div', { className: 'text-sm text-gray-500' }, formatDate(tx.created_at))
                )
              ),
              React.createElement('div', { className: 'text-right' },
                React.createElement('div', { className: 'font-semibold ' + typeColor },
                  formatCurrency(tx.amount_zar)
                ),
                React.createElement('span', { 
                  className: 'text-xs px-2 py-1 rounded-full ' + statusColor
                }, tx.status)
              )
            );
          }) : React.createElement('p', { className: 'text-gray-500 text-center py-4' }, 'No transactions yet')
        )
      )
    )
  );
}

module.exports = DashboardPage;