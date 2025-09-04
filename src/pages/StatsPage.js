var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function StatsPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var portfolioState = useState(null);
  var portfolio = portfolioState[0];
  var setPortfolio = portfolioState[1];

  var tradingStatsState = useState(null);
  var tradingStats = tradingStatsState[0];
  var setTradingStats = tradingStatsState[1];

  var transactionsState = useState([]);
  var transactions = transactionsState[0];
  var setTransactions = transactionsState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  useEffect(function() {
    Promise.all([
      auth.api.get('/stats/portfolio'),
      auth.api.get('/stats/trading'),
      auth.api.get('/trading/transactions?limit=20')
    ])
      .then(function(responses) {
        setPortfolio(responses[0].data);
        setTradingStats(responses[1].data);
        setTransactions(responses[2].data.transactions);
        setLoading(false);
      })
      .catch(function(error) {
        console.error('Failed to fetch stats:', error);
        setLoading(false);
      });
  }, []);

  var formatCurrency = function(amount) {
    return 'R' + parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 });
  };

  var formatCrypto = function(amount, currency) {
    return parseFloat(amount).toFixed(8) + ' ' + currency;
  };

  var formatDate = function(dateString) {
    return new Date(dateString).toLocaleDateString('en-ZA');
  };

  var formatDateTime = function(dateString) {
    return new Date(dateString).toLocaleString('en-ZA');
  };

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading statistics...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      // Header
      React.createElement('div', { className: 'mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Portfolio & Statistics'),
        React.createElement('p', { className: 'text-gray-600' },
          'Track your cryptocurrency portfolio performance and trading history.'
        )
      ),

      // Portfolio Overview
      portfolio && React.createElement('div', null,
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6 mb-8' },
          React.createElement('div', { className: 'card text-center' },
            React.createElement('div', { className: 'card-body' },
              React.createElement('div', { className: 'text-3xl mb-2' }, '💰'),
              React.createElement('div', { className: 'text-2xl font-bold text-blue-600' },
                formatCurrency(portfolio.total_value_zar || 0)
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Portfolio Value')
            )
          ),
          React.createElement('div', { className: 'card text-center' },
            React.createElement('div', { className: 'card-body' },
              React.createElement('div', { className: 'text-3xl mb-2' }, '📊'),
              React.createElement('div', { className: 'text-2xl font-bold text-green-600' },
                portfolio.holdings ? portfolio.holdings.length : 0
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Assets Held')
            )
          ),
          React.createElement('div', { className: 'card text-center' },
            React.createElement('div', { className: 'card-body' },
              React.createElement('div', { className: 'text-3xl mb-2' }, '🔄'),
              React.createElement('div', { className: 'text-2xl font-bold text-purple-600' },
                portfolio.total_transactions || 0
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Transactions')
            )
          )
        ),

        // Holdings
        portfolio.holdings && portfolio.holdings.length > 0 && React.createElement('div', { className: 'card mb-8' },
          React.createElement('div', { className: 'card-header' },
            React.createElement('h2', { className: 'text-lg font-semibold' }, 'Current Holdings')
          ),
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b text-left' },
                    React.createElement('th', { className: 'py-2' }, 'Asset'),
                    React.createElement('th', { className: 'py-2' }, 'Amount'),
                    React.createElement('th', { className: 'py-2' }, 'Current Value'),
                    React.createElement('th', { className: 'py-2' }, 'Cost Basis'),
                    React.createElement('th', { className: 'py-2' }, 'P&L'),
                    React.createElement('th', { className: 'py-2' }, 'P&L %')
                  )
                ),
                React.createElement('tbody', null,
                  portfolio.holdings.map(function(holding) {
                    var profitLossColor = holding.profit_loss >= 0 ? 'text-green-600' : 'text-red-600';
                    var profitLossIcon = holding.profit_loss >= 0 ? '↗' : '↘';
                    
                    return React.createElement('tr', { key: holding.currency, className: 'border-b' },
                      React.createElement('td', { className: 'py-3' },
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement('div', { 
                            className: 'crypto-icon ' + holding.currency.toLowerCase() + ' w-8 h-8 mr-3 text-xs'
                          }, holding.currency),
                          React.createElement('span', { className: 'font-medium' }, holding.currency)
                        )
                      ),
                      React.createElement('td', { className: 'py-3' }, formatCrypto(holding.amount, '')),
                      React.createElement('td', { className: 'py-3 font-semibold' }, formatCurrency(holding.current_value_zar)),
                      React.createElement('td', { className: 'py-3' }, formatCurrency(holding.cost_basis_zar)),
                      React.createElement('td', { className: 'py-3 font-semibold ' + profitLossColor },
                        profitLossIcon + ' ' + formatCurrency(Math.abs(holding.profit_loss))
                      ),
                      React.createElement('td', { className: 'py-3 font-semibold ' + profitLossColor },
                        holding.profit_loss_percentage.toFixed(1) + '%'
                      )
                    );
                  })
                )
              )
            )
          )
        )
      ),

      // Trading Statistics
      tradingStats && React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
        React.createElement('div', { className: 'card text-center' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'text-2xl mb-2' }, '📈'),
            React.createElement('div', { className: 'text-xl font-bold text-green-600' },
              formatCurrency(tradingStats.total_buy_amount || 0)
            ),
            React.createElement('div', { className: 'text-gray-600 text-sm' }, 
              'Total Bought (' + (tradingStats.buy_count || 0) + ' orders)'
            )
          )
        ),
        React.createElement('div', { className: 'card text-center' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'text-2xl mb-2' }, '📉'),
            React.createElement('div', { className: 'text-xl font-bold text-red-600' },
              formatCurrency(tradingStats.total_sell_amount || 0)
            ),
            React.createElement('div', { className: 'text-gray-600 text-sm' }, 
              'Total Sold (' + (tradingStats.sell_count || 0) + ' orders)'
            )
          )
        ),
        React.createElement('div', { className: 'card text-center' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'text-2xl mb-2' }, '💰'),
            React.createElement('div', { className: 'text-xl font-bold text-blue-600' },
              formatCurrency(tradingStats.net_investment || 0)
            ),
            React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Net Investment')
          )
        ),
        React.createElement('div', { className: 'card text-center' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'text-2xl mb-2' }, '⏳'),
            React.createElement('div', { className: 'text-xl font-bold text-yellow-600' },
              tradingStats.pending_count || 0
            ),
            React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Pending Orders')
          )
        )
      ),

      // Transaction History
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h2', { className: 'text-lg font-semibold' }, 'Transaction History')
        ),
        React.createElement('div', { className: 'card-body' },
          transactions.length > 0 ? React.createElement('div', { className: 'overflow-x-auto' },
            React.createElement('table', { className: 'w-full' },
              React.createElement('thead', null,
                React.createElement('tr', { className: 'border-b text-left' },
                  React.createElement('th', { className: 'py-2' }, 'Date'),
                  React.createElement('th', { className: 'py-2' }, 'Type'),
                  React.createElement('th', { className: 'py-2' }, 'Currency'),
                  React.createElement('th', { className: 'py-2' }, 'Amount (ZAR)'),
                  React.createElement('th', { className: 'py-2' }, 'Amount (Crypto)'),
                  React.createElement('th', { className: 'py-2' }, 'Fee'),
                  React.createElement('th', { className: 'py-2' }, 'Status'),
                  React.createElement('th', { className: 'py-2' }, 'Reference')
                )
              ),
              React.createElement('tbody', null,
                transactions.map(function(tx) {
                  var typeColor = tx.type === 'buy' ? 'text-green-600' : 'text-red-600';
                  var typeIcon = tx.type === 'buy' ? '📈' : '📉';
                  var statusColor = {
                    'pending': 'bg-yellow-100 text-yellow-800',
                    'confirmed': 'bg-green-100 text-green-800',
                    'failed': 'bg-red-100 text-red-800'
                  }[tx.status];

                  return React.createElement('tr', { key: tx.id, className: 'border-b text-sm' },
                    React.createElement('td', { className: 'py-3' }, formatDate(tx.created_at)),
                    React.createElement('td', { className: 'py-3' },
                      React.createElement('span', { className: typeColor },
                        typeIcon + ' ' + tx.type.charAt(0).toUpperCase() + tx.type.slice(1)
                      )
                    ),
                    React.createElement('td', { className: 'py-3' },
                      React.createElement('div', { className: 'flex items-center' },
                        React.createElement('div', { 
                          className: 'crypto-icon ' + tx.currency.toLowerCase() + ' w-6 h-6 mr-2 text-xs'
                        }, tx.currency.substring(0, 2)),
                        React.createElement('span', null, tx.currency)
                      )
                    ),
                    React.createElement('td', { className: 'py-3 font-semibold' }, formatCurrency(tx.amount_zar)),
                    React.createElement('td', { className: 'py-3' }, formatCrypto(tx.amount_crypto, '')),
                    React.createElement('td', { className: 'py-3' }, formatCurrency(tx.fee)),
                    React.createElement('td', { className: 'py-3' },
                      React.createElement('span', { 
                        className: 'text-xs px-2 py-1 rounded-full ' + statusColor
                      }, tx.status)
                    ),
                    React.createElement('td', { className: 'py-3 font-mono text-xs' }, tx.reference_code)
                  );
                })
              )
            )
          ) : React.createElement('div', { className: 'text-center py-8' },
            React.createElement('div', { className: 'text-6xl mb-4' }, '📊'),
            React.createElement('h3', { className: 'text-lg font-medium text-gray-900 mb-2' }, 'No transactions yet'),
            React.createElement('p', { className: 'text-gray-600' },
              'Start trading to see your transaction history here.'
            )
          )
        )
      )
    )
  );
}

module.exports = StatsPage;