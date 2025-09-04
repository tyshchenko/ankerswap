var React = require('react');
var ReactRouter = require('react-router-dom');
var useParams = ReactRouter.useParams;
var useNavigate = ReactRouter.useNavigate;

var useAuth = require('../context/AuthContext').useAuth;

function AdvancedTradingPage() {
  var auth = useAuth();
  var params = useParams();
  var navigate = useNavigate();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var selectedPairState = useState('BTC/USDT');
  var selectedPair = selectedPairState[0];
  var setSelectedPair = selectedPairState[1];

  var orderTypeState = useState('limit');
  var orderType = orderTypeState[0];
  var setOrderType = orderTypeState[1];

  var sideState = useState('buy');
  var side = sideState[0];
  var setSide = sideState[1];

  var orderFormState = useState({
    price: '',
    amount: '',
    total: '',
    stopPrice: '',
    takeProfitPrice: '',
    leverage: 1
  });
  var orderForm = orderFormState[0];
  var setOrderForm = orderFormState[1];

  var marketDataState = useState({
    price: 43250.67,
    change24h: 2.45,
    volume24h: 28547892156,
    high24h: 44120.89,
    low24h: 42890.45
  });
  var marketData = marketDataState[0];
  var setMarketData = marketDataState[1];

  var orderBookState = useState({
    bids: [
      { price: 43250.67, amount: 0.5432, total: 23478.26 },
      { price: 43248.12, amount: 1.2341, total: 53356.89 },
      { price: 43245.89, amount: 0.8765, total: 37892.45 },
      { price: 43240.50, amount: 2.1234, total: 91789.12 },
      { price: 43235.67, amount: 0.6789, total: 29345.78 }
    ],
    asks: [
      { price: 43252.34, amount: 0.4321, total: 18678.45 },
      { price: 43255.67, amount: 0.9876, total: 42734.12 },
      { price: 43258.90, amount: 1.5432, total: 66789.34 },
      { price: 43262.45, amount: 0.7654, total: 33123.67 },
      { price: 43265.78, amount: 1.2109, total: 52345.89 }
    ]
  });
  var orderBook = orderBookState[0];
  var setOrderBook = orderBookState[1];

  var positionsState = useState([
    {
      id: 1,
      pair: 'BTC/USDT',
      side: 'LONG',
      size: 0.5,
      entryPrice: 42890.45,
      markPrice: 43250.67,
      pnl: 180.11,
      pnlPercent: 0.84,
      margin: 2144.52,
      leverage: 10
    },
    {
      id: 2,
      pair: 'ETH/USDT',
      side: 'SHORT',
      size: 2.5,
      entryPrice: 2710.34,
      markPrice: 2687.89,
      pnl: 56.13,
      pnlPercent: 2.08,
      margin: 672.97,
      leverage: 5
    }
  ]);
  var positions = positionsState[0];
  var setPositions = positionsState[1];

  var portfolioState = useState({
    totalBalance: 125847.67,
    availableBalance: 98234.12,
    unrealizedPnl: 236.24,
    marginUsed: 2817.49,
    totalPnl24h: 1247.89
  });
  var portfolio = portfolioState[0];
  var setPortfolio = portfolioState[1];

  var handleInputChange = function(field, value) {
    var newForm = {};
    Object.keys(orderForm).forEach(function(key) {
      newForm[key] = orderForm[key];
    });
    newForm[field] = value;
    
    // Auto-calculate total for limit orders
    if ((field === 'price' || field === 'amount') && orderType === 'limit') {
      var price = field === 'price' ? parseFloat(value) || 0 : parseFloat(newForm.price) || 0;
      var amount = field === 'amount' ? parseFloat(value) || 0 : parseFloat(newForm.amount) || 0;
      newForm.total = (price * amount).toFixed(2);
    }
    
    setOrderForm(newForm);
  };

  var handlePlaceOrder = function() {
    console.log('Placing order:', {
      pair: selectedPair,
      type: orderType,
      side: side,
      ...orderForm
    });
    // In real app, this would call the trading API
  };

  var formatPrice = function(price) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  var formatCrypto = function(amount) {
    return amount.toFixed(8);
  };

  var tradingPairs = ['BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'XRP/USDT', 'SOL/USDT', 'ADA/USDT'];
  var orderTypes = [
    { value: 'market', label: 'Market' },
    { value: 'limit', label: 'Limit' },
    { value: 'stop_loss', label: 'Stop Loss' },
    { value: 'take_profit', label: 'Take Profit' },
    { value: 'oco', label: 'OCO' }
  ];

  return React.createElement('div', { className: 'min-h-screen' },
    React.createElement('div', { className: 'container-fluid py-4' },
      // Header with pair selector
      React.createElement('div', { className: 'mb-4' },
        React.createElement('div', { className: 'flex items-center justify-between mb-4' },
          React.createElement('div', { className: 'flex items-center gap-4' },
            React.createElement('h1', { className: 'text-2xl font-bold text-white' }, 'Advanced Trading'),
            React.createElement('select', {
              value: selectedPair,
              onChange: function(e) { setSelectedPair(e.target.value); },
              className: 'form-input w-32'
            },
              tradingPairs.map(function(pair) {
                return React.createElement('option', { key: pair, value: pair }, pair);
              })
            )
          ),
          React.createElement('div', { className: 'flex items-center gap-6 text-sm' },
            React.createElement('div', { className: 'text-center' },
              React.createElement('div', { className: 'text-gray-400' }, 'Price'),
              React.createElement('div', { className: 'price-display text-white' }, formatPrice(marketData.price))
            ),
            React.createElement('div', { className: 'text-center' },
              React.createElement('div', { className: 'text-gray-400' }, '24h Change'),
              React.createElement('div', { className: 'price-up' }, '+' + marketData.change24h + '%')
            ),
            React.createElement('div', { className: 'text-center' },
              React.createElement('div', { className: 'text-gray-400' }, '24h Volume'),
              React.createElement('div', { className: 'text-white' }, '$28.5B')
            )
          )
        )
      ),

      // Main trading interface
      React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6' },
        // Chart Area (spans 2 columns)
        React.createElement('div', { className: 'lg:col-span-2 card' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'flex items-center justify-between mb-4' },
              React.createElement('h3', { className: 'text-lg font-semibold text-white' }, selectedPair + ' Chart'),
              React.createElement('div', { className: 'flex gap-2 text-sm' },
                ['1m', '5m', '15m', '1h', '4h', '1d'].map(function(interval) {
                  return React.createElement('button', {
                    key: interval,
                    className: 'px-3 py-1 bg-slate-700 text-gray-300 rounded hover:bg-slate-600'
                  }, interval);
                })
              )
            ),
            // Simulated chart area
            React.createElement('div', { 
              className: 'h-96 bg-slate-800 rounded flex items-center justify-center border border-slate-600'
            },
              React.createElement('div', { className: 'text-center' },
                React.createElement('div', { className: 'text-gray-400 mb-2' }, '📈'),
                React.createElement('div', { className: 'text-white text-lg font-semibold' }, selectedPair),
                React.createElement('div', { className: 'text-gray-400' }, 'Professional Trading Chart'),
                React.createElement('div', { className: 'text-sm text-gray-500 mt-2' }, 'TradingView Integration')
              )
            )
          )
        ),

        // Order Book
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('h3', { className: 'text-lg font-semibold text-white mb-4' }, 'Order Book'),
            React.createElement('div', { className: 'space-y-1' },
              // Asks (sell orders)
              React.createElement('div', { className: 'text-xs text-gray-400 mb-2' }, 'Price (USDT)  |  Amount (BTC)'),
              orderBook.asks.slice().reverse().map(function(ask, index) {
                return React.createElement('div', {
                  key: 'ask-' + index,
                  className: 'order-book-item text-red-400 hover:bg-red-900 hover:bg-opacity-20'
                },
                  React.createElement('span', { className: 'price-display' }, ask.price.toFixed(2)),
                  React.createElement('span', null, ask.amount.toFixed(4))
                );
              }),
              
              // Spread
              React.createElement('div', { className: 'text-center py-2 border-y border-slate-600' },
                React.createElement('span', { className: 'text-white font-semibold' }, formatPrice(marketData.price)),
                React.createElement('div', { className: 'text-xs text-gray-400' }, 'Spread: $1.67')
              ),
              
              // Bids (buy orders)
              orderBook.bids.map(function(bid, index) {
                return React.createElement('div', {
                  key: 'bid-' + index,
                  className: 'order-book-item text-green-400 hover:bg-green-900 hover:bg-opacity-20'
                },
                  React.createElement('span', { className: 'price-display' }, bid.price.toFixed(2)),
                  React.createElement('span', null, bid.amount.toFixed(4))
                );
              })
            )
          )
        ),

        // Trading Panel
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'flex gap-2 mb-4' },
              React.createElement('button', {
                onClick: function() { setSide('buy'); },
                className: 'flex-1 py-2 px-4 rounded font-semibold ' + 
                  (side === 'buy' ? 'bg-green-600 text-white' : 'bg-slate-700 text-gray-300')
              }, 'Buy'),
              React.createElement('button', {
                onClick: function() { setSide('sell'); },
                className: 'flex-1 py-2 px-4 rounded font-semibold ' + 
                  (side === 'sell' ? 'bg-red-600 text-white' : 'bg-slate-700 text-gray-300')
              }, 'Sell')
            ),

            // Order type selector
            React.createElement('div', { className: 'mb-4' },
              React.createElement('select', {
                value: orderType,
                onChange: function(e) { setOrderType(e.target.value); },
                className: 'form-input w-full'
              },
                orderTypes.map(function(type) {
                  return React.createElement('option', { key: type.value, value: type.value }, type.label);
                })
              )
            ),

            // Order form
            React.createElement('div', { className: 'space-y-3' },
              // Leverage (for margin trading)
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Leverage'),
                React.createElement('div', { className: 'flex items-center gap-2' },
                  React.createElement('input', {
                    type: 'range',
                    min: '1',
                    max: '100',
                    value: orderForm.leverage,
                    onChange: function(e) { handleInputChange('leverage', e.target.value); },
                    className: 'flex-1'
                  }),
                  React.createElement('span', { className: 'text-white font-semibold w-12' }, orderForm.leverage + 'x')
                )
              ),

              // Price (for limit orders)
              (orderType === 'limit' || orderType === 'stop_loss' || orderType === 'take_profit') && 
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Price (USDT)'),
                React.createElement('input', {
                  type: 'number',
                  value: orderForm.price,
                  onChange: function(e) { handleInputChange('price', e.target.value); },
                  placeholder: '0.00',
                  className: 'form-input',
                  step: '0.01'
                })
              ),

              // Stop Price (for stop orders)
              (orderType === 'stop_loss' || orderType === 'oco') && 
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Stop Price (USDT)'),
                React.createElement('input', {
                  type: 'number',
                  value: orderForm.stopPrice,
                  onChange: function(e) { handleInputChange('stopPrice', e.target.value); },
                  placeholder: '0.00',
                  className: 'form-input',
                  step: '0.01'
                })
              ),

              // Amount
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Amount (BTC)'),
                React.createElement('input', {
                  type: 'number',
                  value: orderForm.amount,
                  onChange: function(e) { handleInputChange('amount', e.target.value); },
                  placeholder: '0.00000000',
                  className: 'form-input',
                  step: '0.00000001'
                }),
                React.createElement('div', { className: 'flex gap-1 mt-1' },
                  ['25%', '50%', '75%', '100%'].map(function(percent) {
                    return React.createElement('button', {
                      key: percent,
                      className: 'text-xs px-2 py-1 bg-slate-700 text-gray-300 rounded hover:bg-slate-600',
                      onClick: function() { 
                        var availableBalance = portfolio.availableBalance;
                        var percentage = parseInt(percent) / 100;
                        var amount = (availableBalance * percentage / marketData.price).toFixed(8);
                        handleInputChange('amount', amount);
                      }
                    }, percent);
                  })
                )
              ),

              // Total
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Total (USDT)'),
                React.createElement('input', {
                  type: 'number',
                  value: orderForm.total,
                  onChange: function(e) { handleInputChange('total', e.target.value); },
                  placeholder: '0.00',
                  className: 'form-input',
                  step: '0.01'
                })
              ),

              // Place Order Button
              React.createElement('button', {
                onClick: handlePlaceOrder,
                className: 'btn w-full ' + (side === 'buy' ? 'btn-success' : 'btn-danger')
              }, side.toUpperCase() + ' ' + selectedPair.split('/')[0])
            )
          )
        )
      ),

      // Portfolio Overview & Positions
      React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6' },
        // Portfolio Summary
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-header' },
            React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Portfolio Overview')
          ),
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'grid grid-cols-2 gap-4' },
              React.createElement('div', { className: 'text-center' },
                React.createElement('div', { className: 'text-gray-400 text-sm' }, 'Total Balance'),
                React.createElement('div', { className: 'portfolio-value text-lg' }, formatPrice(portfolio.totalBalance))
              ),
              React.createElement('div', { className: 'text-center' },
                React.createElement('div', { className: 'text-gray-400 text-sm' }, 'Available'),
                React.createElement('div', { className: 'text-white text-lg font-semibold' }, formatPrice(portfolio.availableBalance))
              ),
              React.createElement('div', { className: 'text-center' },
                React.createElement('div', { className: 'text-gray-400 text-sm' }, 'Unrealized PnL'),
                React.createElement('div', { className: 'price-up text-lg font-semibold' }, '+' + formatPrice(portfolio.unrealizedPnl))
              ),
              React.createElement('div', { className: 'text-center' },
                React.createElement('div', { className: 'text-gray-400 text-sm' }, 'Margin Used'),
                React.createElement('div', { className: 'text-white text-lg font-semibold' }, formatPrice(portfolio.marginUsed))
              )
            )
          )
        ),

        // Open Positions
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-header' },
            React.createElement('h3', { className: 'text-lg font-semibold text-white' }, 'Open Positions')
          ),
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'space-y-3' },
              positions.map(function(position) {
                return React.createElement('div', {
                  key: position.id,
                  className: 'p-3 bg-slate-800 rounded border border-slate-600'
                },
                  React.createElement('div', { className: 'flex items-center justify-between mb-2' },
                    React.createElement('div', { className: 'flex items-center gap-2' },
                      React.createElement('span', { className: 'trading-pair text-white font-semibold' }, position.pair),
                      React.createElement('span', { 
                        className: 'px-2 py-1 rounded text-xs font-semibold ' +
                        (position.side === 'LONG' ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400')
                      }, position.side),
                      React.createElement('span', { className: 'text-gray-400 text-sm' }, position.leverage + 'x')
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', { 
                        className: 'font-semibold ' + (position.pnl >= 0 ? 'price-up' : 'price-down')
                      }, (position.pnl >= 0 ? '+' : '') + formatPrice(position.pnl)),
                      React.createElement('div', { 
                        className: 'text-sm ' + (position.pnl >= 0 ? 'price-up' : 'price-down')
                      }, (position.pnl >= 0 ? '+' : '') + position.pnlPercent.toFixed(2) + '%')
                    )
                  ),
                  React.createElement('div', { className: 'grid grid-cols-3 gap-2 text-sm' },
                    React.createElement('div', null,
                      React.createElement('div', { className: 'text-gray-400' }, 'Size'),
                      React.createElement('div', { className: 'text-white' }, position.size + ' BTC')
                    ),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'text-gray-400' }, 'Entry'),
                      React.createElement('div', { className: 'text-white' }, formatPrice(position.entryPrice))
                    ),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'text-gray-400' }, 'Mark'),
                      React.createElement('div', { className: 'text-white' }, formatPrice(position.markPrice))
                    )
                  )
                );
              })
            )
          )
        )
      )
    )
  );
}

module.exports = AdvancedTradingPage;