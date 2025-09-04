var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function BankAccountPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var bankAccountState = useState(null);
  var bankAccount = bankAccountState[0];
  var setBankAccount = bankAccountState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var editingState = useState(false);
  var editing = editingState[0];
  var setEditing = editingState[1];

  var formState = useState({
    account_name: '',
    account_number: '',
    branch_code: ''
  });
  var formData = formState[0];
  var setFormData = formState[1];

  var errorState = useState('');
  var error = errorState[0];
  var setError = errorState[1];

  var successState = useState('');
  var success = successState[0];
  var setSuccess = successState[1];

  useEffect(function() {
    fetchBankAccount();
  }, []);

  var fetchBankAccount = function() {
    auth.api.get('/bank')
      .then(function(response) {
        var account = response.data.bank_account;
        setBankAccount(account);
        if (account) {
          setFormData({
            account_name: account.account_name,
            account_number: account.account_number,
            branch_code: account.branch_code
          });
        }
        setLoading(false);
      })
      .catch(function(error) {
        console.error('Failed to fetch bank account:', error);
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

  var handleSubmit = function(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    auth.api.post('/bank', {
      account_name: formData.account_name,
      account_number: formData.account_number,
      branch_code: formData.branch_code
    })
      .then(function(response) {
        setSuccess(response.data.message);
        setBankAccount(response.data.bank_account);
        setEditing(false);
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Failed to save bank account');
      });
  };

  var handleDelete = function() {
    if (confirm('Are you sure you want to delete your bank account details?')) {
      auth.api.delete('/bank')
        .then(function(response) {
          setSuccess('Bank account details deleted successfully');
          setBankAccount(null);
          setFormData({ account_name: '', account_number: '', branch_code: '' });
          setEditing(false);
        })
        .catch(function(err) {
          setError(err.response?.data?.error || 'Failed to delete bank account');
        });
    }
  };

  var handleEdit = function() {
    setEditing(true);
    setError('');
    setSuccess('');
  };

  var handleCancel = function() {
    setEditing(false);
    if (bankAccount) {
      setFormData({
        account_name: bankAccount.account_name,
        account_number: bankAccount.account_number,
        branch_code: bankAccount.branch_code
      });
    } else {
      setFormData({ account_name: '', account_number: '', branch_code: '' });
    }
    setError('');
  };

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading bank account...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    React.createElement('div', { className: 'max-w-2xl mx-auto' },
      // Header
      React.createElement('div', { className: 'mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Bank Account'),
        React.createElement('p', { className: 'text-gray-600' },
          'Manage your South African bank account for receiving cryptocurrency sale proceeds.'
        )
      ),

      // Messages
      success && React.createElement('div', { className: 'bg-green-100 text-green-700 p-4 rounded mb-6' },
        success
      ),
      error && React.createElement('div', { className: 'bg-red-100 text-red-700 p-4 rounded mb-6' },
        error
      ),

      // Bank Account Card
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header flex justify-between items-center' },
          React.createElement('h2', { className: 'text-lg font-semibold' },
            bankAccount ? 'Your Bank Account' : 'Add Bank Account'
          ),
          bankAccount && !editing && React.createElement('div', { className: 'flex gap-2' },
            React.createElement('button', {
              onClick: handleEdit,
              className: 'btn btn-outline text-sm'
            }, 'Edit'),
            React.createElement('button', {
              onClick: handleDelete,
              className: 'btn btn-danger text-sm'
            }, 'Delete')
          )
        ),
        React.createElement('div', { className: 'card-body' },
          bankAccount && !editing ? React.createElement('div', null,
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Account Holder Name'),
                React.createElement('p', { className: 'font-medium' }, bankAccount.account_name)
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Account Number'),
                React.createElement('p', { className: 'font-medium' }, bankAccount.account_number)
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Branch Code'),
                React.createElement('p', { className: 'font-medium' }, bankAccount.branch_code)
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'form-label' }, 'Added'),
                React.createElement('p', { className: 'font-medium' },
                  new Date(bankAccount.created_at).toLocaleDateString('en-ZA')
                )
              )
            )
          ) : React.createElement('form', { onSubmit: handleSubmit },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'account_name', className: 'form-label' }, 'Account Holder Name'),
              React.createElement('input', {
                type: 'text',
                id: 'account_name',
                name: 'account_name',
                value: formData.account_name,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'John Doe',
                required: true
              }),
              React.createElement('div', { className: 'text-sm text-gray-500 mt-1' },
                'Must match the name on your bank account exactly'
              )
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'account_number', className: 'form-label' }, 'Account Number'),
              React.createElement('input', {
                type: 'text',
                id: 'account_number',
                name: 'account_number',
                value: formData.account_number,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: '1234567890',
                required: true,
                pattern: '[0-9]{8,20}',
                title: 'Account number must be 8-20 digits'
              })
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'branch_code', className: 'form-label' }, 'Branch Code'),
              React.createElement('input', {
                type: 'text',
                id: 'branch_code',
                name: 'branch_code',
                value: formData.branch_code,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: '051001',
                required: true,
                pattern: '[0-9]{6}',
                title: 'Branch code must be exactly 6 digits',
                maxLength: 6
              }),
              React.createElement('div', { className: 'text-sm text-gray-500 mt-1' },
                'Your bank\'s 6-digit branch code'
              )
            ),
            React.createElement('div', { className: 'flex gap-4' },
              React.createElement('button', {
                type: 'submit',
                className: 'btn btn-primary flex-1'
              }, bankAccount ? 'Update Bank Account' : 'Save Bank Account'),
              editing && React.createElement('button', {
                type: 'button',
                onClick: handleCancel,
                className: 'btn btn-outline'
              }, 'Cancel')
            )
          )
        )
      ),

      // Supported Banks Info
      React.createElement('div', { className: 'mt-8 card' },
        React.createElement('div', { className: 'card-body' },
          React.createElement('h3', { className: 'font-semibold mb-3' }, '🏦 Supported Banks'),
          React.createElement('p', { className: 'text-sm text-gray-600 mb-3' },
            'We support all major South African banks:'
          ),
          React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-3 gap-2 text-sm' },
            [
              'Standard Bank', 'FNB', 'ABSA', 'Nedbank', 'Capitec', 'African Bank',
              'Bidvest Bank', 'Discovery Bank', 'TymeBank'
            ].map(function(bank) {
              return React.createElement('div', { key: bank, className: 'flex items-center' },
                React.createElement('span', { className: 'text-green-600 mr-2' }, '✓'),
                React.createElement('span', null, bank)
              );
            })
          )
        )
      ),

      // Security Notice
      React.createElement('div', { className: 'mt-6 card' },
        React.createElement('div', { className: 'card-body' },
          React.createElement('h3', { className: 'font-semibold mb-3' }, '🔒 Security & Privacy'),
          React.createElement('ul', { className: 'text-sm text-gray-600 space-y-2' },
            React.createElement('li', null, '• Your bank details are encrypted and stored securely'),
            React.createElement('li', null, '• We only use your account for cryptocurrency sale proceeds'),
            React.createElement('li', null, '• Transfers are processed within 1-2 business days'),
            React.createElement('li', null, '• You will receive SMS confirmation for all transfers'),
            React.createElement('li', null, '• Age verification is required before using this feature')
          )
        )
      )
    )
  );
}

module.exports = BankAccountPage;