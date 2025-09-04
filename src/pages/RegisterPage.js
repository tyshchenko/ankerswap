var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;
var useNavigate = ReactRouter.useNavigate;

var useAuth = require('../context/AuthContext').useAuth;

function RegisterPage() {
  var auth = useAuth();
  var navigate = useNavigate();
  var useState = React.useState;

  var formState = useState({
    phone_number: '',
    full_name: '',
    email: '',
    password: '',
    confirm_password: ''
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

    // Validate passwords match
    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    auth.register(formData.phone_number, formData.full_name, formData.email, formData.password)
      .then(function() {
        navigate('/verify-age');
      })
      .catch(function(err) {
        setError(err.response?.data?.error || 'Registration failed. Please try again.');
        setLoading(false);
      });
  };

  return React.createElement('div', { className: 'container py-16 animate-fade-in' },
    React.createElement('div', { className: 'max-w-md mx-auto' },
      React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header text-center mobile-text-center' },
          React.createElement('h1', { className: 'text-2xl font-bold text-gray-900' }, 'Create Account'),
          React.createElement('p', { className: 'text-gray-600 mt-2' }, 'Join AnkerPay Classic today')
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
              React.createElement('label', { htmlFor: 'full_name', className: 'form-label' }, 'Full Name'),
              React.createElement('input', {
                type: 'text',
                id: 'full_name',
                name: 'full_name',
                value: formData.full_name,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'John Doe',
                required: true
              })
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'email', className: 'form-label' }, 'Email (Optional)'),
              React.createElement('input', {
                type: 'email',
                id: 'email',
                name: 'email',
                value: formData.email,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'john@example.com'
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
                required: true,
                minLength: 6
              })
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { htmlFor: 'confirm_password', className: 'form-label' }, 'Confirm Password'),
              React.createElement('input', {
                type: 'password',
                id: 'confirm_password',
                name: 'confirm_password',
                value: formData.confirm_password,
                onChange: handleInputChange,
                className: 'form-input',
                placeholder: 'Confirm your password',
                required: true
              })
            ),
            error && React.createElement('div', { className: 'form-error mb-4' }, error),
            React.createElement('button', {
              type: 'submit',
              disabled: loading,
              className: 'btn btn-primary w-full'
            }, loading ? 'Creating Account...' : 'Create Account')
          ),
          React.createElement('div', { className: 'text-center mt-6' },
            React.createElement('p', { className: 'text-gray-600' },
              'Already have an account? ',
              React.createElement(Link, { to: '/login', className: 'text-blue-600 font-medium' }, 'Sign in')
            )
          )
        )
      )
    )
  );
}

module.exports = RegisterPage;