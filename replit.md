# CryptoX Professional Trading Platform

## Overview
CryptoX is a professional-grade cryptocurrency exchange platform with advanced trading features similar to Axiom Trade and other institutional platforms. Built with React and featuring a modern dark theme inspired by Replit's official themes, it provides comprehensive trading tools and analytics.

## Project Architecture
- **Framework**: React 17.0.2 (classic React without JSX)
- **Build System**: Webpack 5 with custom configuration
- **Styling**: Custom CSS with dark theme and professional glassmorphism effects
- **Routing**: React Router DOM 6.2.1
- **State Management**: React Context API for authentication
- **HTTP Client**: Axios for API communication

## Advanced Features
- **Professional Trading Interface**: Multi-panel trading terminal with order book, charts, and advanced order types
- **Portfolio Analytics**: Comprehensive P&L tracking, risk metrics, and performance analysis
- **Algorithmic Trading**: Automated trading bots with multiple strategy templates
- **API Trading**: RESTful and WebSocket API access for algorithmic trading
- **Margin Trading**: Leverage trading with position management and risk controls
- **Real-time Market Data**: Live price feeds, order books, and trading volumes
- **Advanced Charts**: Professional trading charts with technical indicators
- **Risk Management**: Portfolio risk analysis, VaR calculations, and position sizing tools

## Recent Changes (Sept 04, 2025)
- Configured Webpack dev server for Replit environment (host: 0.0.0.0, port: 5000)
- Added `allowedHosts: 'all'` to bypass host header verification for Replit proxy
- Updated proxy configuration for new webpack-dev-server version
- Transformed UI from bright gradient theme to dark crypto exchange theme
- Updated color palette to use slate/navy colors similar to Replit dark theme
- Enhanced glassmorphism effects for dark backgrounds
- Updated typography to use Inter font family

## Development Setup
- Development server runs on port 5000 with hot module replacement
- Backend API proxy configured for port 3001
- Deployment configured for autoscale with build step

## User Preferences
- Dark theme design preferred for crypto exchange aesthetic
- Professional glassmorphism effects
- Mobile-responsive design
- Modern, clean interface similar to established crypto exchanges

## Technical Configuration
- Webpack configured for Replit environment with proper host settings
- Babel configured for React 17 with classic runtime
- CSS-in-JS approach with custom utility classes
- Git version control enabled

## Deployment
- Build command: `npm run build`
- Deployment target: autoscale (stateless frontend)
- Served using `npx serve` on port 5000 in production