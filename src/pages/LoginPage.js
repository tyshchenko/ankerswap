var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;
var useNavigate = ReactRouter.useNavigate;

var useAuth = require('../context/AuthContext').useAuth;

function LoginPage() {
  var auth = useAuth();
  var navigate = useNavigate();
  var useState = React.useState;

  var formState = useState({
    phone_number: '',
    password: ''
  });
  var formData = formState[0];
  var setFormData = formState[1];

  var loadingState = useState(false);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var errorState = useState('');
  var error = errorState[0];
  var setError = errorState[1];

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

    auth.login(formData.phone_number, formData.password)
      .then(function() {
        navigate('/dashboard');
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Login failed. Please try again.');
        setLoading(false);
      });
  };

  return React.createElement('div', { className: 'container py-16 animate-fade-in' },
    React.createElement('div', { className: 'max-w-md mx-auto' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header text-center mobile-text-center' },
          React.createElement('h1', { className: 'text-2xl font-bold text-gray-900' }, 'Sign In'),
          React.createElement('p', { className: 'text-gray-600 mt-2' }, 'Welcome back to AnkerPay Classic')
        ),
        React.createElement('div', { className: 'card-body' },
          React.createElement('form', { onSubmit: handleSubmit },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'phone_number', className: 'form-label' }, 'Phone Number'),
              React.createElement('input', {
                type: 'tel',
                id: 'phone_number',
                name: 'phone_number',
                value: formData.phone_number,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: '+27 81 234 5678',
                required: true
              })
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'password', className: 'form-label' }, 'Password'),
              React.createElement('input', {
                type: 'password',
                id: 'password',
                name: 'password',
                value: formData.password,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'Enter your password',
                required: true
              })
            ),
            error && React.createElement('div', { className: 'form-error mb-4' }, error),
            React.createElement('button', {
              type: 'submit',
              disabled: loading,
              className: 'btn btn-primary w-full'
            }, loading ? 'Signing In...' : 'Sign In')
          ),
          React.createElement('div', { className: 'text-center mt-6' },
            React.createElement('p', { className: 'text-gray-600' },
              "Don't have an account? ",
              React.createElement(Link, { to: '/register', className: 'text-blue-600 font-medium' }, 'Sign up')
            )
          )
        )
      )
    )
  );
}

module.exports = LoginPage;