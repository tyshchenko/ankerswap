var React = require('react');
var ReactRouter = require('react-router-dom');
var Routes = ReactRouter.Routes;
var Route = ReactRouter.Route;
var Navigate = ReactRouter.Navigate;

var useAuth = require('./context/AuthContext').useAuth;
var Navbar = require('./components/Navbar');
var LoadingSpinner = require('./components/LoadingSpinner');

// Pages
var LandingPage = require('./pages/LandingPage');
var LoginPage = require('./pages/LoginPage');
var RegisterPage = require('./pages/RegisterPage');
var VerifyAgePage = require('./pages/VerifyAgePage');
var DashboardPage = require('./pages/DashboardPage');
var TradingPage = require('./pages/TradingPage');
var WalletsPage = require('./pages/WalletsPage');
var BankAccountPage = require('./pages/BankAccountPage');
var ReferralsPage = require('./pages/ReferralsPage');
var StatsPage = require('./pages/StatsPage');
var MarketsPage = require('./pages/MarketsPage');
var AdvancedTradingPage = require('./pages/AdvancedTradingPage');
var PortfolioAnalyticsPage = require('./pages/PortfolioAnalyticsPage');
var APITradingPage = require('./pages/APITradingPage');

// Protected route wrapper
function ProtectedRoute(props) {
  var auth = useAuth();
  
  if (auth.loading) {
    return React.createElement(LoadingSpinner);
  }
  
  if (!auth.user) {
    return React.createElement(Navigate, { to: '/login' });
  }
  
  return props.children;
}

// Verification required route wrapper
function VerificationRoute(props) {
  var auth = useAuth();
  
  if (auth.loading) {
    return React.createElement(LoadingSpinner);
  }
  
  if (!auth.user) {
    return React.createElement(Navigate, { to: '/login' });
  }
  
  if (!auth.user.is_verified) {
    return React.createElement(Navigate, { to: '/verify-age' });
  }
  
  return props.children;
}

function App() {
  var auth = useAuth();

  if (auth.loading) {
    return React.createElement(LoadingSpinner);
  }

  return React.createElement('div', { className: 'min-h-screen' },
    React.createElement(Navbar),
    React.createElement('main', { className: 'animate-fade-in' },
      React.createElement(Routes, null,
        // Public routes
        React.createElement(Route, {
          path: '/',
          element: auth.user 
            ? React.createElement(Navigate, { to: '/dashboard' })
            : React.createElement(LandingPage)
        }),
        React.createElement(Route, {
          path: '/login',
          element: auth.user 
            ? React.createElement(Navigate, { to: '/dashboard' })
            : React.createElement(LoginPage)
        }),
        React.createElement(Route, {
          path: '/register',
          element: auth.user 
            ? React.createElement(Navigate, { to: '/dashboard' })
            : React.createElement(RegisterPage)
        }),
        React.createElement(Route, {
          path: '/markets',
          element: React.createElement(MarketsPage)
        }),
        React.createElement(Route, {
          path: '/advanced-trading',
          element: React.createElement(AdvancedTradingPage)
        }),
        React.createElement(Route, {
          path: '/portfolio-analytics',
          element: React.createElement(PortfolioAnalyticsPage)
        }),
        React.createElement(Route, {
          path: '/api-trading',
          element: React.createElement(APITradingPage)
        }),
        
        // Protected routes
        React.createElement(Route, {
          path: '/verify-age',
          element: React.createElement(ProtectedRoute, null,
            React.createElement(VerifyAgePage)
          )
        }),
        React.createElement(Route, {
          path: '/dashboard',
          element: React.createElement(ProtectedRoute, null,
            React.createElement(DashboardPage)
          )
        }),
        
        // Verification required routes
        React.createElement(Route, {
          path: '/trade/buy',
          element: React.createElement(VerificationRoute, null,
            React.createElement(TradingPage, { type: 'buy' })
          )
        }),
        React.createElement(Route, {
          path: '/trade/sell',
          element: React.createElement(VerificationRoute, null,
            React.createElement(TradingPage, { type: 'sell' })
          )
        }),
        React.createElement(Route, {
          path: '/wallets',
          element: React.createElement(VerificationRoute, null,
            React.createElement(WalletsPage)
          )
        }),
        React.createElement(Route, {
          path: '/bank',
          element: React.createElement(VerificationRoute, null,
            React.createElement(BankAccountPage)
          )
        }),
        React.createElement(Route, {
          path: '/referrals',
          element: React.createElement(ProtectedRoute, null,
            React.createElement(ReferralsPage)
          )
        }),
        React.createElement(Route, {
          path: '/stats',
          element: React.createElement(ProtectedRoute, null,
            React.createElement(StatsPage)
          )
        })
      )
    )
  );
}

module.exports = App;