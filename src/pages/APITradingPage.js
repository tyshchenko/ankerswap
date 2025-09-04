var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function APITradingPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var apiKeysState = useState([]);
  var apiKeys = apiKeysState[0];
  var setApiKeys = apiKeysState[1];

  var activeBotsState = useState([
    {
      id: 1,
      name: 'DCA Bitcoin Bot',
      strategy: 'Dollar Cost Average',
      pair: 'BTC/USDT',
      status: 'RUNNING',
      totalTrades: 127,
      totalPnL: 2847.56,
      pnlPercent: 12.4,
      dailyPnL: 156.78,
      allocation: 10000,
      createdAt: '2024-12-15'
    },
    {
      id: 2,
      name: 'Grid Trading ETH',
      strategy: 'Grid Trading',
      pair: 'ETH/USDT',
      status: 'RUNNING',
      totalTrades: 89,
      totalPnL: 1234.67,
      pnlPercent: 8.9,
      dailyPnL: 67.89,
      allocation: 15000,
      createdAt: '2024-12-20'
    },
    {
      id: 3,
      name: 'Arbitrage Scanner',
      strategy: 'Arbitrage',
      pair: 'MULTI',
      status: 'PAUSED',
      totalTrades: 45,
      totalPnL: 567.89,
      pnlPercent: 5.7,
      dailyPnL: 0,
      allocation: 8000,
      createdAt: '2024-12-22'
    }
  ]);
  var activeBots = activeBotsState[0];
  var setActiveBots = activeBotsState[1];

  var strategyTemplatesState = useState([
    {
      id: 1,
      name: 'DCA (Dollar Cost Average)',
      description: 'Systematically buy assets at regular intervals regardless of price',
      riskLevel: 'Low',
      expectedReturn: '8-15%',
      timeframe: 'Long-term',
      minCapital: 1000
    },
    {
      id: 2,
      name: 'Grid Trading',
      description: 'Place buy/sell orders at regular intervals above and below current price',
      riskLevel: 'Medium',
      expectedReturn: '15-25%',
      timeframe: 'Medium-term',
      minCapital: 5000
    },
    {
      id: 3,
      name: 'Momentum Trading',
      description: 'Follow price trends and momentum with technical indicators',
      riskLevel: 'High',
      expectedReturn: '20-40%',
      timeframe: 'Short-term',
      minCapital: 2000
    },
    {
      id: 4,
      name: 'Mean Reversion',
      description: 'Buy oversold assets and sell overbought ones based on statistical analysis',
      riskLevel: 'Medium',
      expectedReturn: '12-20%',
      timeframe: 'Medium-term',
      minCapital: 3000
    },
    {
      id: 5,
      name: 'Arbitrage',
      description: 'Profit from price differences across multiple exchanges',
      riskLevel: 'Low',
      expectedReturn: '5-12%',
      timeframe: 'Short-term',
      minCapital: 10000
    }
  ]);
  var strategyTemplates = strategyTemplatesState[0];

  var apiStatsState = useState({
    totalCalls: 1247892,
    successRate: 99.7,
    avgLatency: 23,
    rateLimitUsed: 67.8,
    monthlyVolume: 2847392.56
  });
  var apiStats = apiStatsState[0];

  var newBotFormState = useState({
    name: '',
    strategy: '',
    pair: 'BTC/USDT',
    allocation: '',
    riskLevel: 'medium'
  });
  var newBotForm = newBotFormState[0];
  var setNewBotForm = newBotFormState[1];

  var showCreateBotState = useState(false);
  var showCreateBot = showCreateBotState[0];
  var setShowCreateBot = showCreateBotState[1];

  var formatPrice = function(price) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  var formatPercent = function(percent) {
    return (percent >= 0 ? '+' : '') + percent.toFixed(2) + '%';
  };

  var getStatusColor = function(status) {
    switch(status) {
      case 'RUNNING': return 'bg-green-900 text-green-400';
      case 'PAUSED': return 'bg-yellow-900 text-yellow-400';
      case 'STOPPED': return 'bg-red-900 text-red-400';
      default: return 'bg-gray-900 text-gray-400';
    }
  };

  var getRiskColor = function(risk) {
    switch(risk.toLowerCase()) {
      case 'low': return 'risk-low';
      case 'medium': return 'risk-medium';
      case 'high': return 'risk-high';
      default: return 'risk-medium';
    }
  };

  var handleBotFormChange = function(field, value) {
    var newForm = {};
    Object.keys(newBotForm).forEach(function(key) {
      newForm[key] = newBotForm[key];
    });
    newForm[field] = value;
    setNewBotForm(newForm);
  };

  var handleCreateBot = function() {
    console.log('Creating new trading bot:', newBotForm);
    // In real app, this would call the API
    setShowCreateBot(false);
    setNewBotForm({ name: '', strategy: '', pair: 'BTC/USDT', allocation: '', riskLevel: 'medium' });
  };

  return React.createElement('div', { className: 'container py-8' },
    // Header
    React.createElement('div', { className: 'mb-8' },
      React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' }, 'API & Algorithmic Trading'),
      React.createElement('p', { className: 'text-gray-300' },
        'Automated trading strategies, API management, and algorithmic trading tools'
      )
    ),

    // API Statistics
    React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-5 gap-4 mb-8' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'API Calls Today'),
          React.createElement('div', { className: 'text-2xl font-bold text-blue-400' }, apiStats.totalCalls.toLocaleString()),
          React.createElement('div', { className: 'text-xs text-gray-400' }, 'Total requests')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Success Rate'),
          React.createElement('div', { className: 'text-2xl font-bold text-green-400' }, apiStats.successRate + '%'),
          React.createElement('div', { className: 'text-xs text-gray-400' }, 'Uptime')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Avg Latency'),
          React.createElement('div', { className: 'text-2xl font-bold text-yellow-400' }, apiStats.avgLatency + 'ms'),
          React.createElement('div', { className: 'text-xs text-gray-400' }, 'Response time')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Rate Limit'),
          React.createElement('div', { className: 'text-2xl font-bold text-orange-400' }, apiStats.rateLimitUsed + '%'),
          React.createElement('div', { className: 'text-xs text-gray-400' }, 'Used today')
        )
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('h3', { className: 'text-sm font-medium text-gray-400 mb-1' }, 'Monthly Volume'),
          React.createElement('div', { className: 'text-2xl font-bold text-purple-400' }, formatPrice(apiStats.monthlyVolume)),
          React.createElement('div', { className: 'text-xs text-gray-400' }, 'Trading volume')
        )
      )
    ),

    // Active Trading Bots
    React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header flex items-center justify-between' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Active Trading Bots'),
          React.createElement('button', {
            onClick: function() { setShowCreateBot(true); },
            className: 'btn btn-primary text-sm'
          }, '+ Create Bot')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-4' },
            activeBots.map(function(bot) {
              return React.createElement('div', { key: bot.id, className: 'position-card' },
                React.createElement('div', { className: 'flex items-center justify-between mb-3' },
                  React.createElement('div', null,
                    React.createElement('h4', { className: 'font-semibold text-white' }, bot.name),
                    React.createElement('div', { className: 'flex items-center gap-2 mt-1' },
                      React.createElement('span', { className: 'text-sm text-gray-400' }, bot.strategy),
                      React.createElement('span', { className: 'text-sm trading-pair text-blue-400' }, bot.pair),
                      React.createElement('span', { 
                        className: 'px-2 py-1 rounded text-xs font-semibold ' + getStatusColor(bot.status)
                      }, bot.status)
                    )
                  ),
                  React.createElement('div', { className: 'text-right' },
                    React.createElement('div', { className: 'font-semibold price-up' }, formatPrice(bot.totalPnL)),
                    React.createElement('div', { className: 'text-sm price-up' }, formatPercent(bot.pnlPercent))
                  )
                ),
                React.createElement('div', { className: 'grid grid-cols-3 gap-3 text-sm' },
                  React.createElement('div', null,
                    React.createElement('div', { className: 'text-gray-400' }, 'Trades'),
                    React.createElement('div', { className: 'text-white font-semibold' }, bot.totalTrades)
                  ),
                  React.createElement('div', null,
                    React.createElement('div', { className: 'text-gray-400' }, 'Daily P&L'),
                    React.createElement('div', { className: 'text-green-400 font-semibold' }, formatPrice(bot.dailyPnL))
                  ),
                  React.createElement('div', null,
                    React.createElement('div', { className: 'text-gray-400' }, 'Allocation'),
                    React.createElement('div', { className: 'text-white font-semibold' }, formatPrice(bot.allocation))
                  )
                ),
                React.createElement('div', { className: 'flex gap-2 mt-3' },
                  React.createElement('button', { className: 'btn btn-outline text-xs px-3 py-1' }, 'Configure'),
                  React.createElement('button', { className: 'btn btn-secondary text-xs px-3 py-1' }, 
                    bot.status === 'RUNNING' ? 'Pause' : 'Start'
                  ),
                  React.createElement('button', { className: 'btn btn-danger text-xs px-3 py-1' }, 'Stop')
                )
              );
            })
          )
        )
      ),

      // Strategy Templates
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Strategy Templates')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-3' },
            strategyTemplates.map(function(strategy) {
              return React.createElement('div', { key: strategy.id, className: 'p-3 bg-slate-800 rounded border border-slate-600' },
                React.createElement('div', { className: 'flex items-center justify-between mb-2' },
                  React.createElement('div', null,
                    React.createElement('h4', { className: 'font-semibold text-white' }, strategy.name),
                    React.createElement('div', { className: 'flex items-center gap-2 mt-1' },
                      React.createElement('span', { className: 'risk-indicator ' + getRiskColor(strategy.riskLevel) }, 
                        strategy.riskLevel + ' Risk'
                      ),
                      React.createElement('span', { className: 'text-sm text-gray-400' }, strategy.timeframe)
                    )
                  ),
                  React.createElement('div', { className: 'text-right text-sm' },
                    React.createElement('div', { className: 'text-green-400 font-semibold' }, strategy.expectedReturn),
                    React.createElement('div', { className: 'text-gray-400' }, 'Expected Return')
                  )
                ),
                React.createElement('p', { className: 'text-sm text-gray-300 mb-2' }, strategy.description),
                React.createElement('div', { className: 'flex items-center justify-between' },
                  React.createElement('span', { className: 'text-xs text-gray-400' }, 
                    'Min Capital: ' + formatPrice(strategy.minCapital)
                  ),
                  React.createElement('button', { className: 'btn btn-primary text-xs px-3 py-1' }, 'Use Template')
                )
              );
            })
          )
        )
      )
    ),

    // Create Bot Modal
    showCreateBot && React.createElement('div', { 
      className: 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50',
      onClick: function() { setShowCreateBot(false); }
    },
      React.createElement('div', { 
        className: 'card w-full max-w-md mx-4',
        onClick: function(e) { e.stopPropagation(); }
      },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Create Trading Bot')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('div', { className: 'space-y-4' },
            React.createElement('div', null,
              React.createElement('label', { className: 'form-label' }, 'Bot Name'),
              React.createElement('input', {
                type: 'text',
                value: newBotForm.name,
                onChange: function(e) { handleBotFormChange('name', e.target.value); },
                placeholder: 'Enter bot name',
                className: 'form-input'
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'form-label' }, 'Strategy'),
              React.createElement('select', {
                value: newBotForm.strategy,
                onChange: function(e) { handleBotFormChange('strategy', e.target.value); },
                className: 'form-input'
              },
                React.createElement('option', { value: '' }, 'Select Strategy'),
                strategyTemplates.map(function(template) {
                  return React.createElement('option', { key: template.id, value: template.name }, template.name);
                })
              )
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'form-label' }, 'Trading Pair'),
              React.createElement('select', {
                value: newBotForm.pair,
                onChange: function(e) { handleBotFormChange('pair', e.target.value); },
                className: 'form-input'
              },
                ['BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'XRP/USDT', 'SOL/USDT'].map(function(pair) {
                  return React.createElement('option', { key: pair, value: pair }, pair);
                })
              )
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'form-label' }, 'Allocation (USDT)'),
              React.createElement('input', {
                type: 'number',
                value: newBotForm.allocation,
                onChange: function(e) { handleBotFormChange('allocation', e.target.value); },
                placeholder: '1000',
                className: 'form-input',
                min: '100',
                step: '100'
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'form-label' }, 'Risk Level'),
              React.createElement('select', {
                value: newBotForm.riskLevel,
                onChange: function(e) { handleBotFormChange('riskLevel', e.target.value); },
                className: 'form-input'
              },
                React.createElement('option', { value: 'low' }, 'Low Risk'),
                React.createElement('option', { value: 'medium' }, 'Medium Risk'),
                React.createElement('option', { value: 'high' }, 'High Risk')
              )
            )
          ),
          React.createElement('div', { className: 'flex gap-3 mt-6' },
            React.createElement('button', {
              onClick: function() { setShowCreateBot(false); },
              className: 'btn btn-outline flex-1'
            }, 'Cancel'),
            React.createElement('button', {
              onClick: handleCreateBot,
              className: 'btn btn-primary flex-1'
            }, 'Create Bot')
          )
        )
      )
    ),

    // API Management Section
    React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'card-header' },
        React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'API Key Management')
      ),
      React.createElement('div', { className: 'card-body' },
        React.createElement('div', { className: 'bg-slate-800 p-6 rounded-lg border border-slate-600' },
          React.createElement('div', { className: 'text-center mb-6' },
            React.createElement('div', { className: 'text-4xl mb-3' }, '🔑'),
            React.createElement('h4', { className: 'text-xl font-semibold text-white mb-2' }, 'API Access'),
            React.createElement('p', { className: 'text-gray-400' }, 'Manage your API keys for algorithmic trading and third-party integrations')
          ),
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
            React.createElement('div', { className: 'space-y-4' },
              React.createElement('h5', { className: 'font-semibold text-white' }, 'REST API'),
              React.createElement('div', { className: 'space-y-2 text-sm' },
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Base URL:'),
                  React.createElement('code', { className: 'text-blue-400' }, 'https://api.cryptox.com/v1')
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Rate Limit:'),
                  React.createElement('span', { className: 'text-white' }, '1200 req/min')
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Authentication:'),
                  React.createElement('span', { className: 'text-white' }, 'API Key + HMAC')
                )
              ),
              React.createElement('button', { className: 'btn btn-primary w-full' }, 'Generate API Key')
            ),
            React.createElement('div', { className: 'space-y-4' },
              React.createElement('h5', { className: 'font-semibold text-white' }, 'WebSocket API'),
              React.createElement('div', { className: 'space-y-2 text-sm' },
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Endpoint:'),
                  React.createElement('code', { className: 'text-blue-400' }, 'wss://ws.cryptox.com')
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Max Connections:'),
                  React.createElement('span', { className: 'text-white' }, '10 per IP')
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', { className: 'text-gray-400' }, 'Data Types:'),
                  React.createElement('span', { className: 'text-white' }, 'Orders, Trades, Books')
                )
              ),
              React.createElement('button', { className: 'btn btn-outline w-full' }, 'View Documentation')
            )
          )
        )
      )
    )
  );
}

module.exports = APITradingPage;