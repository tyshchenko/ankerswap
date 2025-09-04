var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;

function LandingPage() {
  var features = [
    {
      title: 'Advanced Trading',
      description: 'Spot, margin, and futures trading with professional charting tools and technical analysis.',
      icon: '📈'
    },
    {
      title: 'Institutional Security',
      description: 'Bank-grade security with cold storage, 2FA, and insurance protection for your assets.',
      icon: '🔒'
    },
    {
      title: 'Real-time Data',
      description: 'Live market data, order books, and instant trade execution with minimal slippage.',
      icon: '⚡'
    },
    {
      title: 'Multiple Order Types',
      description: 'Market, limit, stop-loss, and advanced order types for sophisticated trading strategies.',
      icon: '🎯'
    },
    {
      title: 'Portfolio Analytics',
      description: 'Advanced portfolio tracking, P&L analysis, and performance metrics dashboard.',
      icon: '📊'
    },
    {
      title: 'API Access',
      description: 'RESTful and WebSocket APIs for algorithmic trading and automated strategies.',
      icon: '🔧'
    }
  ];

  var cryptos = ['BTC', 'ETH', 'USDC', 'USDT', 'SOL', 'BNB', 'XRP', 'TRX'];

  return React.createElement('div', { className: 'min-h-screen' },
    // Hero Section
    React.createElement('div', { className: 'hero py-16 text-white' },
      React.createElement('div', { className: 'container text-center' },
        React.createElement('h1', { className: 'text-4xl md:text-6xl font-bold mb-6' },
          'Trade Crypto Like a',
          React.createElement('br'),
          React.createElement('span', { style: { color: 'rgb(96, 165, 250)' } }, 'Professional')
        ),
        React.createElement('p', { className: 'text-xl mb-8' },
          'Advanced crypto trading platform with real-time charts, multiple order types, and institutional-grade security. Trade 100+ cryptocurrencies with professional tools.'
        ),
        React.createElement('div', { className: 'flex flex-col md:flex-row justify-center mb-8 mobile-stack' },
          React.createElement(Link, {
            to: '/register',
            className: 'btn btn-primary mb-4 md:mb-0 md:mr-4 glass-strong mobile-full-width',
            style: { 
              background: 'rgba(59, 130, 246, 0.9)',
              color: 'white',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }
          }, 'Start Trading →'),
          React.createElement(Link, {
            to: '/markets',
            className: 'btn glass mobile-full-width',
            style: { 
              background: 'rgba(51, 65, 85, 0.4)',
              color: 'white',
              border: '2px solid rgba(148, 163, 184, 0.4)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)'
            }
          }, 'View Markets')
        )
      )
    ),

    // Supported Cryptocurrencies
    React.createElement('div', { className: 'py-16' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-3xl font-bold text-white mb-4' },
            'Top Trading Pairs'
          ),
          React.createElement('p', { className: 'text-lg text-gray-300' },
            'Advanced trading tools for 100+ cryptocurrencies with institutional liquidity'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6' },
          cryptos.map(function(crypto) {
            return React.createElement('div', { key: crypto, className: 'text-center animate-fade-in' },
              React.createElement('div', { 
                className: 'crypto-icon ' + crypto.toLowerCase() + ' w-16 h-16 mx-auto mb-3 text-lg'
              }, crypto),
              React.createElement('p', { className: 'text-sm font-medium text-white' }, crypto)
            );
          })
        )
      )
    ),

    // Features
    React.createElement('div', { className: 'py-16' },
      React.createElement('div', { className: 'container' },
        React.createElement('div', { className: 'text-center mb-16' },
          React.createElement('h2', { className: 'text-3xl font-bold text-white mb-4' },
            'Why Choose CryptoX?'
          ),
          React.createElement('p', { className: 'text-lg text-gray-300' },
            'Professional-grade crypto exchange with advanced trading tools, deep liquidity, and institutional security.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' },
          features.map(function(feature, index) {
            return React.createElement('div', { key: index, className: 'text-center p-6 card animate-slide-up' },
              React.createElement('div', { 
                className: 'w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto mb-6 text-2xl border border-white border-opacity-30'
              }, feature.icon),
              React.createElement('h3', { className: 'text-xl font-semibold text-white mb-4' },
                feature.title
              ),
              React.createElement('p', { className: 'text-gray-300' },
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
          React.createElement('h2', { className: 'text-3xl font-bold text-white mb-4' },
            'Start Trading in Minutes'
          ),
          React.createElement('p', { className: 'text-lg text-gray-300' },
            'Professional crypto trading in three simple steps'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3' },
          [
            { step: '1', title: 'Create Account', desc: 'Sign up and complete KYC verification to access professional trading features.' },
            { step: '2', title: 'Fund Your Account', desc: 'Deposit funds via bank transfer, credit card, or cryptocurrency to start trading.' },
            { step: '3', title: 'Trade Professionally', desc: 'Use advanced charts, order types, and trading tools to execute your strategies.' }
          ].map(function(item) {
            return React.createElement('div', { key: item.step, className: 'text-center p-6 card animate-slide-up' },
              React.createElement('div', { 
                className: 'w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold glass-card border border-white border-opacity-30'
              }, item.step),
              React.createElement('h3', { className: 'text-xl font-semibold text-white mb-4' },
                item.title
              ),
              React.createElement('p', { className: 'text-gray-300' },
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
          'Ready for Professional Trading?'
        ),
        React.createElement('p', { className: 'text-xl mb-8' },
          'Join thousands of traders using advanced tools and deep liquidity'
        ),
        React.createElement(Link, {
          to: '/register',
          className: 'btn glass-strong mobile-full-width',
          style: { 
            background: 'rgba(59, 130, 246, 0.9)', 
            color: 'white',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)'
          }
        }, 'Start Trading Now')
      )
    )
  );
}

module.exports = LandingPage;