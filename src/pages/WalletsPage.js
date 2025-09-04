var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function WalletsPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var walletsState = useState([]);
  var wallets = walletsState[0];
  var setWallets = walletsState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var formState = useState({
    currency: 'BTC',
    address: ''
  });
  var formData = formState[0];
  var setFormData = formState[1];

  var showFormState = useState(false);
  var showForm = showFormState[0];
  var setShowForm = showFormState[1];

  var errorState = useState('');
  var error = errorState[0];
  var setError = errorState[1];

  var successState = useState('');
  var success = successState[0];
  var setSuccess = successState[1];

  useEffect(function() {
    fetchWallets();
  }, []);

  var fetchWallets = function() {
    auth.api.get('/wallets')
      .then(function(response) {
        setWallets(response.data.wallets);
        setLoading(false);
      })
      .catch(function(error) {
        console.error('Failed to fetch wallets:', error);
        setLoading(false);
      });
  };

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

  var handleAddWallet = function(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    auth.api.post('/wallets/add', {
      currency: formData.currency,
      address: formData.address
    })
      .then(function(response) {
        setSuccess(response.data.message);
        setFormData({ currency: 'BTC', address: '' });
        setShowForm(false);
        fetchWallets();
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Failed to add wallet');
      });
  };

  var handleSetDefault = function(currency) {
    auth.api.post('/wallets/set-default', { currency: currency })
      .then(function(response) {
        setSuccess('Default wallet updated successfully');
        fetchWallets();
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Failed to set default wallet');
      });
  };

  var handleRemoveWallet = function(currency) {
    if (confirm('Are you sure you want to remove this wallet address?')) {
      auth.api.delete('/wallets/' + currency)
        .then(function(response) {
          setSuccess('Wallet address removed successfully');
          fetchWallets();
        })
        .catch(function(err) {
          setError(err.response?.data?.error || 'Failed to remove wallet');
        });
    }
  };

  var supportedCurrencies = ['BTC', 'ETH', 'USDC', 'USDT', 'SOL', 'BNB', 'XRP', 'TRX'];

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading wallets...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    React.createElement('div', { className: 'max-w-4xl mx-auto' },
      // Header
      React.createElement('div', { className: 'mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-white mb-2' }, 'Wallet Management'),
        React.createElement('p', { className: 'text-gray-300' },
          'Manage your crypto wallets and addresses for deposits and withdrawals.'
        )
      ),

      // Messages
      success && React.createElement('div', { className: 'bg-green-100 text-green-700 p-4 rounded mb-6' },
        success
      ),
      error && React.createElement('div', { className: 'bg-red-100 text-red-700 p-4 rounded mb-6' },
        error
      ),

      // Add Wallet Button
      React.createElement('div', { className: 'mb-6' },
        React.createElement('button', {
          onClick: function() { setShowForm(!showForm); },
          className: 'btn btn-primary'
        }, showForm ? 'Cancel' : 'Add Wallet Address')
      ),

      // Add Wallet Form
      showForm && React.createElement('div', { className: 'card mb-6' },
        React.createElement('div', { className: 'card-header' },
          React.createElement('h2', { className: 'text-lg font-semibold' }, 'Add Wallet Address')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('form', { onSubmit: handleAddWallet },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'currency', className: 'form-label' }, 'Cryptocurrency'),
              React.createElement('select', {
                id: 'currency',
                name: 'currency',
                value: formData.currency,
                onChange: handleInputChange,
                className: 'form-input'
              },
                supportedCurrencies.map(function(currency) {
                  return React.createElement('option', { key: currency, value: currency }, currency);
                })
              )
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'address', className: 'form-label' }, 'Wallet Address'),
              React.createElement('input', {
                type: 'text',
                id: 'address',
                name: 'address',
                value: formData.address,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'Enter your wallet address',
                required: true
              }),
              React.createElement('div', { className: 'text-sm text-gray-500 mt-1' },
                'Make sure this address is correct. Incorrect addresses may result in lost funds.'
              )
            ),
            React.createElement('button', {
              type: 'submit',
              className: 'btn btn-primary'
            }, 'Add Wallet')
          )
        )
      ),

      // Wallets List
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
        wallets.map(function(wallet) {
          return React.createElement('div', { key: wallet.currency, className: 'card' },
            React.createElement('div', { className: 'card-body' },
              React.createElement('div', { className: 'flex items-center justify-between mb-4' },
                React.createElement('div', { className: 'flex items-center' },
                  React.createElement('div', { 
                    className: 'crypto-icon ' + wallet.currency.toLowerCase() + ' w-10 h-10 mr-3 text-sm'
                  }, wallet.currency),
                  React.createElement('div', null,
                    React.createElement('h3', { className: 'font-semibold' }, wallet.currency),
                    wallet.is_default && React.createElement('span', { 
                      className: 'text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full'
                    }, 'Default')
                  )
                ),
                React.createElement('div', { className: 'flex gap-2' },
                  !wallet.is_default && wallet.address && React.createElement('button', {
                    onClick: function() { handleSetDefault(wallet.currency); },
                    className: 'btn btn-outline text-xs px-2 py-1'
                  }, 'Set Default'),
                  wallet.address && React.createElement('button', {
                    onClick: function() { handleRemoveWallet(wallet.currency); },
                    className: 'btn btn-danger text-xs px-2 py-1'
                  }, 'Remove')
                )
              ),
              wallet.address ? React.createElement('div', null,
                React.createElement('p', { className: 'text-sm text-gray-600 mb-2' }, 'Address:'),
                React.createElement('div', { 
                  className: 'bg-gray-100 p-3 rounded text-sm font-mono break-all'
                }, wallet.address),
                React.createElement('button', {
                  onClick: function() {
                    navigator.clipboard.writeText(wallet.address);
                    setSuccess('Address copied to clipboard!');
                    setTimeout(function() { setSuccess(''); }, 3000);
                  },
                  className: 'btn btn-outline text-xs mt-2'
                }, '📋 Copy Address')
              ) : React.createElement('div', { className: 'text-center py-4' },
                React.createElement('p', { className: 'text-gray-500 mb-3' }, 'No wallet address added'),
                React.createElement('button', {
                  onClick: function() {
                    setFormData({ currency: wallet.currency, address: '' });
                    setShowForm(true);
                  },
                  className: 'btn btn-primary text-sm'
                }, 'Add Address')
              )
            )
          );
        })
      ),

      // Info Section
      React.createElement('div', { className: 'mt-8 card' },
        React.createElement('div', { className: 'card-body' },
          React.createElement('h3', { className: 'font-semibold mb-3' }, '💡 Important Information'),
          React.createElement('ul', { className: 'text-sm text-gray-600 space-y-2' },
            React.createElement('li', null, '• Only add wallet addresses that you control'),
            React.createElement('li', null, '• Double-check addresses before saving - incorrect addresses result in lost funds'),
            React.createElement('li', null, '• Your default wallet is used for automatic transactions'),
            React.createElement('li', null, '• We support major cryptocurrencies with secure processing'),
            React.createElement('li', null, '• External exchange wallets are supported (Luno, Binance, etc.)')
          )
        )
      )
    )
  );
}

module.exports = WalletsPage;