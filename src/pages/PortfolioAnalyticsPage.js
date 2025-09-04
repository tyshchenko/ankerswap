var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function PortfolioAnalyticsPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var portfolioDataState = useState({
    totalValue: 125847.67,
    totalPnL: 12847.34,
    totalPnLPercent: 11.37,
    dayPnL: 1247.89,
    dayPnLPercent: 1.02,
    weekPnL: 3456.78,
    monthPnL: 8923.45,
    maxDrawdown: -2847.56,
    sharpeRatio: 1.84,
    sortino: 2.31,
    winRate: 67.8,
    avgWin: 423.67,
    avgLoss: -187.34
  });
  var portfolioData = portfolioDataState[0];

  var assetAllocationState = useState([
    { asset: 'BTC', value: 52847.23, percent: 42.0, pnl: 5847.23, pnlPercent: 12.4 },
    { asset: 'ETH', value: 31245.89, percent: 24.8, pnl: 2345.89, pnlPercent: 8.1 },
    { asset: 'BNB', value: 18923.45, percent: 15.0, pnl: 1923.45, pnlPercent: 11.3 },
    { asset: 'SOL', value: 12456.78, percent: 9.9, pnl: 1456.78, pnlPercent: 13.2 },
    { asset: 'XRP', value: 6234.56, percent: 5.0, pnl: 734.56, pnlPercent: 13.4 },
    { asset: 'USDT', value: 4139.76, percent: 3.3, pnl: 0, pnlPercent: 0 }
  ]);
  var assetAllocation = assetAllocationState[0];

  var tradingHistoryState = useState([
    { id: 1, date: '2025-01-04', pair: 'BTC/USDT', side: 'BUY', amount: 0.5, price: 42890.45, pnl: 180.11, status: 'FILLED' },
    { id: 2, date: '2025-01-04', pair: 'ETH/USDT', side: 'SELL', amount: 2.5, price: 2710.34, pnl: -45.23, status: 'FILLED' },
    { id: 3, date: '2025-01-03', pair: 'BNB/USDT', side: 'BUY', amount: 15.0, price: 315.67, pnl: 234.56, status: 'FILLED' },
    { id: 4, date: '2025-01-03', pair: 'SOL/USDT', side: 'BUY', amount: 50.0, price: 98.23, pnl: 123.45, status: 'FILLED' },
    { id: 5, date: '2025-01-02', pair: 'XRP/USDT', side: 'SELL', amount: 1000, price: 0.6234, pnl: 67.89, status: 'FILLED' }
  ]);
  var tradingHistory = tradingHistoryState[0];

  var performanceMetricsState = useState([
    { period: '1D', pnl: 1247.89, pnlPercent: 1.02, volume: 45678.90 },
    { period: '7D', pnl: 3456.78, pnlPercent: 2.84, volume: 234567.89 },
    { period: '30D', pnl: 8923.45, pnlPercent: 7.63, volume: 1234567.89 },
    { period: '90D', pnl: 18456.78, pnlPercent: 17.23, volume: 3456789.12 },
    { period: '1Y', pnl: 42847.34, pnlPercent: 51.67, volume: 12345678.90 }
  ]);
  var performanceMetrics = performanceMetricsState[0];

  var riskMetricsState = useState({
    portfolioVar: 8934.56, // Value at Risk
    expectedShortfall: 12456.78,
    beta: 1.23,
    alpha: 0.045,
    volatility: 0.187,
    correlation: 0.834
  });
  var riskMetrics = riskMetricsState[0];

  var formatPrice = function(price) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  var formatPercent = function(percent) {
    return (percent >= 0 ? '+' : '') + percent.toFixed(2) + '%';
  };

  var getPerformanceClass = function(value) {
    return value >= 0 ? 'price-up' : 'price-down';
  };

  return React.createElement('div', { className: 'container py-8' },
    // Header
    React.createElement('div', { className: 'mb-8' },
      React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' }, 'Portfolio Analytics'),
      React.createElement('p', { className: 'text-gray-300' },
        'Comprehensive portfolio analysis with advanced metrics and risk assessment'
      )
    ),

    // Portfolio Summary Cards
    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Total Portfolio Value'),
          React.createElement('div', { className: 'portfolio-value' }, formatPrice(portfolioData.totalValue)),
          React.createElement('div', { className: 'text-sm mt-1 ' + getPerformanceClass(portfolioData.dayPnL) },
            formatPercent(portfolioData.dayPnLPercent) + ' (24h)'
          )
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Total P&L'),
          React.createElement('div', { className: 'text-2xl font-bold ' + getPerformanceClass(portfolioData.totalPnL) },
            formatPrice(portfolioData.totalPnL)
          ),
          React.createElement('div', { className: 'text-sm mt-1 ' + getPerformanceClass(portfolioData.totalPnL) },
            formatPercent(portfolioData.totalPnLPercent) + ' (All Time)'
          )
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Sharpe Ratio'),
          React.createElement('div', { className: 'text-2xl font-bold text-blue-400' }, portfolioData.sharpeRatio),
          React.createElement('div', { className: 'text-sm mt-1 text-gray-400' }, 'Risk-Adjusted Return')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Win Rate'),
          React.createElement('div', { className: 'text-2xl font-bold text-green-400' }, portfolioData.winRate + '%'),
          React.createElement('div', { className: 'text-sm mt-1 text-gray-400' }, 'Profitable Trades')
        )
      )
    ),

    // Main Analytics Grid
    React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
      // Asset Allocation
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Asset Allocation')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-4' },
            assetAllocation.map(function(asset) {
              return React.createElement('div', { key: asset.asset },
                React.createElement('div', { className: 'flex items-center justify-between mb-2' },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement('div', { 
                      className: 'crypto-icon ' + asset.asset.toLowerCase() + ' w-8 h-8 mr-3 text-xs'
                    }, asset.asset),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-semibold text-white' }, asset.asset),
                      React.createElement('div', { className: 'text-sm text-gray-400' }, asset.percent + '% of portfolio')
                    )
                  ),
                  React.createElement('div', { className: 'text-right' },
                    React.createElement('div', { className: 'font-semibold text-white' }, formatPrice(asset.value)),
                    React.createElement('div', { className: 'text-sm ' + getPerformanceClass(asset.pnl) },
                      formatPercent(asset.pnlPercent)
                    )
                  )
                ),
                React.createElement('div', { className: 'w-full bg-slate-700 rounded-full h-2' },
                  React.createElement('div', {
                    className: 'bg-blue-500 h-2 rounded-full',
                    style: { width: asset.percent + '%' }
                  })
                )
              );
            })
          )
        )
      ),

      // Performance Metrics
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Performance Overview')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-4' },
            performanceMetrics.map(function(metric) {
              return React.createElement('div', { key: metric.period, className: 'flex items-center justify-between' },
                React.createElement('div', null,
                  React.createElement('div', { className: 'font-medium text-white' }, metric.period),
                  React.createElement('div', { className: 'text-sm text-gray-400' }, 'Volume: ' + formatPrice(metric.volume))
                ),
                React.createElement('div', { className: 'text-right' },
                  React.createElement('div', { className: 'font-semibold ' + getPerformanceClass(metric.pnl) },
                    formatPrice(metric.pnl)
                  ),
                  React.createElement('div', { className: 'text-sm ' + getPerformanceClass(metric.pnl) },
                    formatPercent(metric.pnlPercent)
                  )
                )
              );
            })
          )
        )
      )
    ),

    // Risk Metrics and Trading History
    React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
      // Risk Metrics
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Risk Analysis')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-4' },
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Value at Risk (95%)'),
              React.createElement('span', { className: 'text-red-400 font-semibold' }, formatPrice(riskMetrics.portfolioVar))
            ),
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Expected Shortfall'),
              React.createElement('span', { className: 'text-red-400 font-semibold' }, formatPrice(riskMetrics.expectedShortfall))
            ),
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Portfolio Beta'),
              React.createElement('span', { className: 'text-white font-semibold' }, riskMetrics.beta)
            ),
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Alpha'),
              React.createElement('span', { className: 'text-green-400 font-semibold' }, '+' + (riskMetrics.alpha * 100).toFixed(2) + '%')
            ),
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Volatility'),
              React.createElement('span', { className: 'text-yellow-400 font-semibold' }, (riskMetrics.volatility * 100).toFixed(1) + '%')
            ),
            React.createElement('div', { className: 'flex justify-between' },
              React.createElement('span', { className: 'text-gray-400' }, 'Market Correlation'),
              React.createElement('span', { className: 'text-blue-400 font-semibold' }, riskMetrics.correlation.toFixed(3))
            )
          )
        )
      ),

      // Recent Trading History
      React.createElement('div', { className: 'lg:col-span-2 card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Recent Trades')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'table-responsive' },
            React.createElement('table', { className: 'w-full' },
              React.createElement('thead', null,
                React.createElement('tr', { className: 'border-b border-slate-600' },
                  React.createElement('th', { className: 'text-left py-2 text-gray-400 text-sm' }, 'Date'),
                  React.createElement('th', { className: 'text-left py-2 text-gray-400 text-sm' }, 'Pair'),
                  React.createElement('th', { className: 'text-left py-2 text-gray-400 text-sm' }, 'Side'),
                  React.createElement('th', { className: 'text-right py-2 text-gray-400 text-sm' }, 'Amount'),
                  React.createElement('th', { className: 'text-right py-2 text-gray-400 text-sm' }, 'Price'),
                  React.createElement('th', { className: 'text-right py-2 text-gray-400 text-sm' }, 'P&L')
                )
              ),
              React.createElement('tbody', null,
                tradingHistory.map(function(trade) {
                  return React.createElement('tr', { key: trade.id, className: 'border-b border-slate-700' },
                    React.createElement('td', { className: 'py-3 text-gray-300 text-sm' }, trade.date),
                    React.createElement('td', { className: 'py-3 text-white font-semibold trading-pair' }, trade.pair),
                    React.createElement('td', { className: 'py-3' },
                      React.createElement('span', { 
                        className: 'px-2 py-1 rounded text-xs font-semibold ' +
                        (trade.side === 'BUY' ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400')
                      }, trade.side)
                    ),
                    React.createElement('td', { className: 'py-3 text-right text-white' }, trade.amount),
                    React.createElement('td', { className: 'py-3 text-right text-white price-display' }, formatPrice(trade.price)),
                    React.createElement('td', { className: 'py-3 text-right font-semibold ' + getPerformanceClass(trade.pnl) },
                      (trade.pnl >= 0 ? '+' : '') + formatPrice(trade.pnl)
                    )
                  );
                })
              )
            )
          )
        )
      )
    )
  );
}

module.exports = PortfolioAnalyticsPage;