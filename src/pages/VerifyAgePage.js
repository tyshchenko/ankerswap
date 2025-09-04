var React = require('react');
var ReactRouter = require('react-router-dom');
var useNavigate = ReactRouter.useNavigate;

var useAuth = require('../context/AuthContext').useAuth;

function VerifyAgePage() {
  var auth = useAuth();
  var navigate = useNavigate();
  var useState = React.useState;

  var dateState = useState('');
  var dateOfBirth = dateState[0];
  var setDateOfBirth = dateState[1];

  var loadingState = useState(false);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var errorState = useState('');
  var error = errorState[0];
  var setError = errorState[1];

  var handleSubmit = function(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    auth.verifyAge(dateOfBirth)
      .then(function() {
        navigate('/dashboard');
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Age verification failed. Please try again.');
        setLoading(false);
      });
  };

  return React.createElement('div', { className: 'container py-16' },
    React.createElement('div', { className: 'max-w-md mx-auto' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header text-center' },
          React.createElement('div', { className: 'text-4xl mb-4' }, '🔒'),
          React.createElement('h1', { className: 'text-2xl font-bold text-gray-900' }, 'Age Verification'),
          React.createElement('p', { className: 'text-gray-600 mt-2' }, 
            'You must be 18 or older to use AnkerPay Classic'
          )
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('form', { onSubmit: handleSubmit },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'date_of_birth', className: 'form-label' }, 'Date of Birth'),
              React.createElement('input', {
                type: 'date',
                id: 'date_of_birth',
                value: dateOfBirth,
                onChange: function(e) { setDateOfBirth(e.target.value); },
                className: 'form-input',
                required: true,
                max: new Date().toISOString().split('T')[0] // Today's date as max
              })
            ),
            React.createElement('div', { className: 'bg-blue-50 p-4 rounded mb-4' },
              React.createElement('div', { className: 'flex items-start' },
                React.createElement('div', { className: 'text-blue-600 text-xl mr-3' }, 'ℹ️'),
                React.createElement('div', null,
                  React.createElement('h3', { className: 'font-medium text-blue-900 mb-1' }, 'Why do we need this?'),
                  React.createElement('p', { className: 'text-sm text-blue-700' },
                    'Age verification is required by South African financial regulations for cryptocurrency trading services.'
                  )
                )
              )
            ),
            error && React.createElement('div', { className: 'form-error mb-4' }, error),
            React.createElement('button', {
              type: 'submit',
              disabled: loading || !dateOfBirth,
              className: 'btn btn-primary w-full'
            }, loading ? 'Verifying...' : 'Verify Age')
          )
        )
      )
    )
  );
}

module.exports = VerifyAgePage;