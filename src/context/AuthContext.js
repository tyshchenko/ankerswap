var React = require('react');
var axios = require('axios');

var AuthContext = React.createContext();

// Create axios instance
var api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

function AuthProvider(props) {
  var useState = React.useState;
  var useEffect = React.useEffect;
  
  var state = useState({
    user: null,
    loading: true,
    isAuthenticated: false
  });
  var authState = state[0];
  var setAuthState = state[1];

  // Set up axios interceptors
  useEffect(function() {
    // Request interceptor
    var requestInterceptor = api.interceptors.request.use(
      function(config) {
        var token = localStorage.getItem('ankerpay_classic_token');
        if (token) {
          config.headers.Authorization = 'Bearer ' + token;
        }
        return config;
      },
      function(error) {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    var responseInterceptor = api.interceptors.response.use(
      function(response) {
        return response;
      },
      function(error) {
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('ankerpay_classic_token');
          setAuthState({
            user: null,
            loading: false,
            isAuthenticated: false
          });
        }
        return Promise.reject(error);
      }
    );

    return function() {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  // Check for existing token on mount
  useEffect(function() {
    var token = localStorage.getItem('ankerpay_classic_token');
    if (token) {
      api.get('/auth/me')
        .then(function(response) {
          setAuthState({
            user: response.data.user,
            loading: false,
            isAuthenticated: true
          });
        })
        .catch(function() {
          localStorage.removeItem('ankerpay_classic_token');
          setAuthState({
            user: null,
            loading: false,
            isAuthenticated: false
          });
        });
    } else {
      setAuthState({
        user: null,
        loading: false,
        isAuthenticated: false
      });
    }
  }, []);

  var login = function(phoneNumber, password) {
    return api.post('/auth/login', {
      phone_number: phoneNumber,
      password: password
    }).then(function(response) {
      var token = response.data.token;
      var user = response.data.user;
      
      localStorage.setItem('ankerpay_classic_token', token);
      setAuthState({
        user: user,
        loading: false,
        isAuthenticated: true
      });
      
      return response.data;
    });
  };

  var register = function(phoneNumber, fullName, email, password) {
    return api.post('/auth/register', {
      phone_number: phoneNumber,
      full_name: fullName,
      email: email,
      password: password
    }).then(function(response) {
      var token = response.data.token;
      var user = response.data.user;
      
      localStorage.setItem('ankerpay_classic_token', token);
      setAuthState({
        user: user,
        loading: false,
        isAuthenticated: true
      });
      
      return response.data;
    });
  };

  var logout = function() {
    localStorage.removeItem('ankerpay_classic_token');
    setAuthState({
      user: null,
      loading: false,
      isAuthenticated: false
    });
  };

  var verifyAge = function(dateOfBirth) {
    return api.post('/auth/verify-age', {
      date_of_birth: dateOfBirth
    }).then(function(response) {
      setAuthState(function(prevState) {
        return {
          user: response.data.user,
          loading: prevState.loading,
          isAuthenticated: prevState.isAuthenticated
        };
      });
      return response.data;
    });
  };

  var value = {
    user: authState.user,
    loading: authState.loading,
    isAuthenticated: authState.isAuthenticated,
    login: login,
    register: register,
    logout: logout,
    verifyAge: verifyAge,
    api: api
  };

  return React.createElement(AuthContext.Provider, { value: value }, props.children);
}

function useAuth() {
  var context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

module.exports = {
  AuthProvider: AuthProvider,
  useAuth: useAuth
};