var React = require('react');
var ReactDOM = require('react-dom');
var BrowserRouter = require('react-router-dom').BrowserRouter;
var App = require('./App');
var AuthProvider = require('./context/AuthContext').AuthProvider;
require('./styles/main.css');

// Create root element and render app
var rootElement = document.getElementById('root');

ReactDOM.render(
  React.createElement(React.StrictMode, null,
    React.createElement(BrowserRouter, null,
      React.createElement(AuthProvider, null,
        React.createElement(App, null)
      )
    )
  ),
  rootElement
);