var React = require('react');
var ReactRouter = require('react-router-dom');
var Link = ReactRouter.Link;
var useLocation = ReactRouter.useLocation;

var useAuth = require('../context/AuthContext').useAuth;

function Navbar() {
  var auth = useAuth();
  var location = useLocation();
  var useState = React.useState;
  
  var mobileMenuState = useState(false);
  var mobileMenuOpen = mobileMenuState[0];
  var setMobileMenuOpen = mobileMenuState[1];

  var navigation = auth.isAuthenticated ? [
    { name: 'Portfolio', href: '/dashboard' },
    { name: 'Markets', href: '/markets' },
    { name: 'Pro Trading', href: '/advanced-trading' },
    { name: 'Analytics', href: '/portfolio-analytics' },
    { name: 'API/Bots', href: '/api-trading' },
    { name: 'Spot', href: '/trade/buy' },
    { name: 'P2P', href: '/trade/sell' },
    { name: 'Wallets', href: '/wallets' }
  ] : [
    { name: 'Markets', href: '/markets' },
    { name: 'Pro Trading', href: '/advanced-trading' },
    { name: 'Analytics', href: '/portfolio-analytics' },
    { name: 'API/Bots', href: '/api-trading' }
  ];

  var handleLogout = function() {
    auth.logout();
    setMobileMenuOpen(false);
  };

  return React.createElement('nav', { className: 'navbar' },
    React.createElement('div', { className: 'container' },
      React.createElement('div', { className: 'flex justify-between items-center py-4' },
        // Logo and brand
        React.createElement('div', { className: 'flex items-center' },
          React.createElement(Link, { to: '/', className: 'flex items-center' },
            React.createElement('div', { 
              className: 'w-10 h-10 bg-blue-500 rounded-lg text-white font-bold flex items-center justify-center text-sm mr-3 glass-card' 
            }, '₿'),
            React.createElement('span', { className: 'text-xl font-bold text-white' }, 'CryptoX')
          )
        ),

        // Desktop navigation
        auth.isAuthenticated && React.createElement('div', { className: 'hidden-mobile flex items-center' },
          navigation.map(function(item) {
            var isActive = location.pathname === item.href || 
              (item.href.indexOf('/trade') === 0 && location.pathname.indexOf('/trade') === 0);
            
            return React.createElement(Link, {
              key: item.name,
              to: item.href,
              className: 'nav-link' + (isActive ? ' active' : '')
            }, item.name);
          })
        ),

        // User menu
        React.createElement('div', { className: 'flex items-center' },
          auth.isAuthenticated ? React.createElement('div', { className: 'flex items-center' },
            React.createElement('div', { className: 'hidden-mobile flex items-center mr-4' },
              React.createElement('span', { className: 'text-sm text-gray-200' }, auth.user.full_name),
              !auth.user.is_verified && React.createElement('span', { 
                className: 'ml-2 px-3 py-1 status-badge text-yellow-800' 
              }, 'Verify Age')
            ),
            React.createElement('button', {
              onClick: handleLogout,
              className: 'btn btn-secondary'
            }, 'Logout')
          ) : React.createElement('div', { className: 'hidden-mobile flex items-center' },
            React.createElement(Link, { to: '/login', className: 'nav-link mr-2' }, 'Login'),
            React.createElement(Link, { to: '/register', className: 'btn btn-primary' }, 'Sign Up')
          ),

          // Mobile menu button
          React.createElement('button', {
            onClick: function() { setMobileMenuOpen(!mobileMenuOpen); },
            className: 'hidden-desktop glass-card p-3 ml-2 rounded-lg border border-white border-opacity-30 text-xl font-bold transition-all duration-300',
            style: { 
              backgroundColor: 'rgba(51, 65, 85, 0.4)',
              color: 'rgb(226, 232, 240)',
              minWidth: '48px',
              minHeight: '48px'
            }
          }, mobileMenuOpen ? '×' : '☰')
        )
      ),

      // Mobile menu
      mobileMenuOpen && React.createElement('div', { 
        className: 'hidden-desktop glass-card mt-4 rounded-lg p-4 animate-fade-in',
        style: { marginTop: '1rem' }
      },
        auth.isAuthenticated ? React.createElement('div', null,
          React.createElement('div', { className: 'mb-4 p-4 glass rounded-lg' },
            React.createElement('div', { className: 'font-medium text-white' }, auth.user.full_name),
            !auth.user.is_verified && React.createElement('div', { 
              className: 'text-sm text-yellow-400 mt-1 font-medium' 
            }, 'Age verification required')
          ),
          navigation.map(function(item) {
            return React.createElement(Link, {
              key: item.name,
              to: item.href,
              className: 'block nav-link mb-2 mobile-full-width',
              onClick: function() { setMobileMenuOpen(false); }
            }, item.name);
          }),
          React.createElement('button', {
            onClick: handleLogout,
            className: 'btn btn-secondary w-full mt-4 mobile-full-width'
          }, 'Logout')
        ) : React.createElement('div', null,
          React.createElement(Link, { 
            to: '/login', 
            className: 'block nav-link mb-2 mobile-full-width',
            onClick: function() { setMobileMenuOpen(false); }
          }, 'Login'),
          React.createElement(Link, { 
            to: '/register', 
            className: 'btn btn-primary w-full mobile-full-width',
            onClick: function() { setMobileMenuOpen(false); }
          }, 'Sign Up')
        )
      )
    )
  );
}

module.exports = Navbar;