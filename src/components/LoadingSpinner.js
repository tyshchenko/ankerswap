var React = require('react');

function LoadingSpinner() {
  return React.createElement('div', { 
    className: 'flex items-center justify-center min-h-screen' 
  },
    React.createElement('div', { className: 'spinner' })
  );
}

module.exports = LoadingSpinner;