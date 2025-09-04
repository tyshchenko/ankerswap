var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;

function LandingPage() {
  var features = [
    {
      title: 'Easy Trading',
      description: 'Buy and sell cryptocurrencies with Standard Bank ATMs or direct bank transfers.',
      icon: '💱'
    },
    {
      title: 'Secure & Verified',
      description: 'Age verification and secure wallet management to protect your investments.',
      icon: '🔒'
    },
    {
      title: 'User Friendly',
      description: 'Clean interface designed for both beginners and experienced traders.',
      icon: '📱'
    },
    {
      title: 'Multiple Options',
      description: 'Trade using ATM deposits or bank transfers with competitive fees.',
      icon: '💳'
    },
    {
      title: 'Track Performance',
      description: 'Monitor trading history, portfolio performance, and referral earnings.',
      icon: '📊'
    }
  ];

  var cryptos = ['BTC', 'ETH', 'USDC', 'USDT', 'SOL', 'BNB', 'XRP', 'TRX'];

  return React.createElement('div', { className: 'min-h-screen' },
    // Hero Section
    React.createElement('div', { className: 'hero py-16 text-white' },
      React.createElement('div', { className: 'container text-center' },
        React.createElement('h1', { className: 'text-4xl md:text-6xl font-bold mb-6' },
          'Trade Crypto with',
          React.createElement('br'),
          React.createElement('span', { style: { color: 'rgb(254, 240, 138)' } }, 'Standard Bank ATMs')
        ),
        React.createElement('p', { className: 'text-xl mb-8' },
          'The easiest way to buy and sell cryptocurrency in South Africa. Use your Standard Bank card at any ATM or transfer directly from your bank account.'
        ),
        React.createElement('div', { className: 'flex flex-col md:flex-row justify-center mb-8 mobile-stack' },
          React.createElement(Link, {
            to: '/register',
            className: 'btn btn-primary mb-4 md:mb-0 md:mr-4 glass-strong mobile-full-width',
            style: { 
              background: 'rgba(255, 255, 255, 0.9)',
              color: 'rgb(37, 99, 235)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }
          }, 'Get Started Now →'),
          React.createElement(Link, {
            to: '/login',
            className: 'btn glass mobile-full-width',
            style: { 
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)'
            }
          }, 'Sign In')
        )
      )
    ),

    // Supported Cryptocurrencies
    React.createElement('div', { className: 'py-16' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' },
            'Supported Cryptocurrencies'
          ),
          React.createElement('p', { className: 'text-lg text-gray-600' },
            'Trade the most popular digital assets with competitive rates'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6' },
          cryptos.map(function(crypto) {
            return React.createElement('div', { key: crypto, className: 'text-center animate-fade-in' },
              React.createElement('div', { 
                className: 'crypto-icon ' + crypto.toLowerCase() + ' w-16 h-16 mx-auto mb-3 text-lg'
              }, crypto),
              React.createElement('p', { className: 'text-sm font-medium text-gray-900' }, crypto)
            );
          })
        )
      )
    ),

    // Features
    React.createElement('div', { className: 'py-16' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'text-center mb-16' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' },
            'Why Choose AnkerPay Classic?'
          ),
          React.createElement('p', { className: 'text-lg text-gray-600' },
            'We make cryptocurrency trading accessible, secure, and convenient for everyone in South Africa.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' },
          features.map(function(feature, index) {
            return React.createElement('div', { key: index, className: 'text-center p-6 card animate-slide-up' },
              React.createElement('div', { 
                className: 'w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto mb-6 text-2xl border border-white border-opacity-30'
              }, feature.icon),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-4' },
                feature.title
              ),
              React.createElement('p', { className: 'text-gray-600' },
                feature.description
              )
            );
          })
        )
      )
    ),

    // How it Works
    React.createElement('div', { className: 'py-16' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'text-center mb-16' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' },
            'How It Works'
          ),
          React.createElement('p', { className: 'text-lg text-gray-600' },
            'Get started trading in just three simple steps'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3' },
          [
            { step: '1', title: 'Sign Up & Verify', desc: 'Create your account and complete age verification to start trading securely.' },
            { step: '2', title: 'Add Wallets & Bank Details', desc: 'Set up your cryptocurrency wallets and bank account for seamless transactions.' },
            { step: '3', title: 'Start Trading', desc: 'Buy or sell cryptocurrency using ATMs or direct bank transfers with competitive rates.' }
          ].map(function(item) {
            return React.createElement('div', { key: item.step, className: 'text-center p-6 card animate-slide-up' },
              React.createElement('div', { 
                className: 'w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold glass-card border border-white border-opacity-30'
              }, item.step),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-4' },
                item.title
              ),
              React.createElement('p', { className: 'text-gray-600' },
                item.desc
              )
            );
          })
        )
      )
    ),

    // CTA Section
    React.createElement('div', { 
      className: 'py-16 text-white',
      style: {
        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.9), rgba(29, 78, 216, 0.9))'
      }
    },
      React.createElement('div', { className: 'container text-center' },
        React.createElement('h2', { className: 'text-3xl font-bold mb-4' },
          'Ready to Start Trading?'
        ),
        React.createElement('p', { className: 'text-xl mb-8' },
          'Join thousands of South Africans already trading cryptocurrency with AnkerPay Classic'
        ),
        React.createElement(Link, {
          to: '/register',
          className: 'btn glass-strong mobile-full-width',
          style: { 
            background: 'rgba(255, 255, 255, 0.9)', 
            color: 'rgb(37, 99, 235)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)'
          }
        }, 'Create Account Now')
      )
    )
  );
}

module.exports = LandingPage;