var React = require('react');
var ReactRouter = require('react-router-dom');
var useParams = ReactRouter.useParams;
var useNavigate = ReactRouter.useNavigate;
var Link = ReactRouter.Link;

var useAuth = require('../context/AuthContext').useAuth;

function TradingPage(props) {
  var auth = useAuth();
  var params = useParams();
  var navigate = useNavigate();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var type = props.type || params.type;
  var isBuying = type === 'buy';

  var formState = useState({
    currency: 'BTC',
    amount: ''
  });
  var formData = formState[0];
  var setFormData = formState[1];

  var tradingDataState = useState(null);
  var tradingData = tradingDataState[0];
  var setTradingData = tradingDataState[1];

  var loadingState = useState(false);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var errorState = useState('');
  var error = errorState[0];
  var setError = errorState[1];

  var successState = useState(null);
  var success = successState[0];
  var setSuccess = successState[1];

  useEffect(function() {
    // Fetch trading overview
    auth.api.get('/trading/overview')
      .then(function(response) {
        setTradingData(response.data);
      })
      .catch(function(error) {
        console.error('Failed to fetch trading data:', error);
      });
  }, []);

  var handleInputChange = function(e) {
    var name = e.target.name;
    var value = e.target.value;
    setFormData(function(prev) {
      var newData = {};
      Object.keys(prev).forEach(function(key) {
        newData[key] = prev[key];
      });
      newData[name] = value;
      return newData;
    });
  };

  var handleSubmit = function(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(null);

    var endpoint = isBuying ? '/trading/buy' : '/trading/sell';
    
    auth.api.post(endpoint, {
      currency: formData.currency,
      amount: parseFloat(formData.amount)
    })
      .then(function(response) {
        setSuccess(response.data);
        setFormData({ currency: 'BTC', amount: '' });
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Transaction failed. Please try again.');
      })
      .finally(function() {
        setLoading(false);
      });
  };

  var formatCurrency = function(amount) {
    return 'R' + parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 });
  };

  var calculateCrypto = function() {
    if (!tradingData || !formData.amount || !tradingData.prices[formData.currency]) {
      return 0;
    }
    var price = isBuying ? tradingData.prices[formData.currency].bp : tradingData.prices[formData.currency].sp;
    return parseFloat(formData.amount) / price;
  };

  var calculateFee = function() {
    if (!tradingData || !formData.currency) {
      return 0;
    }
    return tradingData.fees[formData.currency] || 50;
  };

  if (!tradingData) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading trading data...')
      )
    );
  }

  var availableCoins = isBuying ? tradingData.supported_coins : tradingData.sellable_coins;

  return React.createElement('div', { className: 'container py-8' },
    React.createElement('div', { className: 'max-w-2xl mx-auto' },
      // Header
      React.createElement('div', { className: 'text-center mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' },
          isBuying ? 'Spot Trading - Buy' : 'P2P Trading - Sell'
        ),
        React.createElement('p', { className: 'text-gray-300' },
          isBuying 
            ? 'Professional spot trading with real-time market prices and instant execution'
            : 'Peer-to-peer trading with competitive rates and secure escrow'
        )
      ),

      success ? React.createElement('div', { className: 'card mb-8' },
        React.createElement('div', { className: 'card-body text-center' },
          React.createElement('div', { className: 'text-6xl mb-4' }, '✅'),
          React.createElement('h2', { className: 'text-2xl font-bold text-green-600 mb-4' },
            isBuying ? 'Buy Order Created!' : 'Sell Order Created!'
          ),
          React.createElement('div', { className: 'mb-6' },
            React.createElement('p', { className: 'text-lg mb-2' },
              'Transaction: ' + formatCurrency(success.transaction.amount_zar)
            ),
            React.createElement('p', { className: 'text-gray-600' },
              'Reference: ' + success.transaction.reference_code
            )
          ),
          React.createElement('div', { className: 'bg-gray-50 p-4 rounded mb-6' },
            React.createElement('h3', { className: 'font-semibold mb-2' }, 'Next Steps:'),
            React.createElement('ul', { className: 'text-sm text-gray-600 text-left' },
              success.next_steps.map(function(step, index) {
                return React.createElement('li', { key: index, className: 'mb-1' }, '• ' + step);
              })
            )
          ),
          React.createElement('div', { className: 'flex gap-4 justify-center' },
            React.createElement(Link, { to: '/dashboard', className: 'btn btn-primary' }, 'Back to Dashboard'),
            React.createElement('button', {
              onClick: function() { setSuccess(null); },
              className: 'btn btn-outline'
            }, 'Create Another Order')
          )
        )
      ) : React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-body' },
          React.createElement('form', { onSubmit: handleSubmit },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'currency', className: 'form-label' }, 'Cryptocurrency'),
              React.createElement('select', {
                id: 'currency',
                name: 'currency',
                value: formData.currency,
                onChange: handleInputChange,
                className: 'form-input'
              },
                availableCoins.map(function(coin) {
                  var price = tradingData.prices[coin];
                  var currentPrice = isBuying ? price.bp : price.sp;
                  return React.createElement('option', { key: coin, value: coin },
                    coin + ' - ' + formatCurrency(currentPrice)
                  );
                })
              )
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'amount', className: 'form-label' }, 'Amount (ZAR)'),
              React.createElement('input', {
                type: 'number',
                id: 'amount',
                name: 'amount',
                value: formData.amount,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'Enter amount in Rand',
                min: tradingData.limits.min_amount,
                max: tradingData.limits.max_amount,
                step: '0.01',
                required: true
              }),
              React.createElement('div', { className: 'text-sm text-gray-500 mt-1' },
                'Min: ' + formatCurrency(tradingData.limits.min_amount) + ' | ' +
                'Max: ' + formatCurrency(tradingData.limits.max_amount)
              )
            ),

            // Calculation Summary
            formData.amount && React.createElement('div', { className: 'bg-gray-50 p-4 rounded mb-4' },
              React.createElement('h3', { className: 'font-semibold mb-3' }, 'Transaction Summary'),
              React.createElement('div', { className: 'space-y-2 text-sm' },
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', null, 'Amount:'),
                  React.createElement('span', { className: 'font-medium' }, formatCurrency(formData.amount))
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', null, 'You will ' + (isBuying ? 'receive' : 'send') + ':'),
                  React.createElement('span', { className: 'font-medium' },
                    calculateCrypto().toFixed(8) + ' ' + formData.currency
                  )
                ),
                React.createElement('div', { className: 'flex justify-between' },
                  React.createElement('span', null, 'Trading fee:'),
                  React.createElement('span', { className: 'font-medium' }, formatCurrency(calculateFee()))
                ),
                React.createElement('div', { className: 'border-t pt-2 flex justify-between' },
                  React.createElement('span', { className: 'font-semibold' }, 'Total:'),
                  React.createElement('span', { className: 'font-semibold' },
                    formatCurrency(parseFloat(formData.amount) + calculateFee())
                  )
                )
              )
            ),

            error && React.createElement('div', { className: 'form-error mb-4' }, error),
            
            React.createElement('button', {
              type: 'submit',
              disabled: loading || !formData.amount,
              className: 'btn ' + (isBuying ? 'btn-success' : 'btn-danger') + ' w-full'
            }, loading ? 'Processing...' : (isBuying ? 'Create Buy Order' : 'Create Sell Order'))
          )
        )
      ),

      // Info section
      React.createElement('div', { className: 'mt-8 grid grid-cols-1 md:grid-cols-2 gap-6' },
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('h3', { className: 'font-semibold mb-3' }, isBuying ? 'How to Pay' : 'How to Receive Funds'),
            React.createElement('ul', { className: 'text-sm text-gray-600 space-y-2' },
              isBuying ? [
                'Visit any Standard Bank ATM',
                'Select "Pay" or "Deposits"',
                'Use your reference code',
                'Deposit the exact amount',
                'Crypto transferred within 1 hour'
              ].map(function(step, index) {
                return React.createElement('li', { key: index }, '• ' + step);
              }) : [
                'Send crypto to our secure wallet',
                'Use the provided reference code',
                'Funds transferred to your bank',
                'Processing takes 1-2 business days',
                'SMS confirmation when complete'
              ].map(function(step, index) {
                return React.createElement('li', { key: index }, '• ' + step);
              })
            )
          )
        ),
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'card-body' },
            React.createElement('h3', { className: 'font-semibold mb-3' }, 'Trading Fees'),
            React.createElement('div', { className: 'text-sm text-gray-600 space-y-2' },
              Object.keys(tradingData.fees).slice(0, 4).map(function(currency) {
                return React.createElement('div', { key: currency, className: 'flex justify-between' },
                  React.createElement('span', null, currency + ':'),
                  React.createElement('span', null, formatCurrency(tradingData.fees[currency]))
                );
              }),
              React.createElement('div', { className: 'pt-2 border-t text-xs' },
                'Competitive rates with no hidden fees'
              )
            )
          )
        )
      )
    )
  );
}

module.exports = TradingPage;