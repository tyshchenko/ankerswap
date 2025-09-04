var React = require('react');
var useAuth = require('../context/AuthContext').useAuth;

function ReferralsPage() {
  var auth = useAuth();
  var useState = React.useState;
  var useEffect = React.useEffect;

  var referralDataState = useState(null);
  var referralData = referralDataState[0];
  var setReferralData = referralDataState[1];

  var leaderboardState = useState([]);
  var leaderboard = leaderboardState[0];
  var setLeaderboard = leaderboardState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var successState = useState('');
  var success = successState[0];
  var setSuccess = successState[1];

  useEffect(function() {
    Promise.all([
      auth.api.get('/referrals'),
      auth.api.get('/referrals/leaderboard?limit=10')
    ])
      .then(function(responses) {
        setReferralData(responses[0].data);
        setLeaderboard(responses[1].data.leaderboard);
        setLoading(false);
      })
      .catch(function(error) {
        console.error('Failed to fetch referral data:', error);
        setLoading(false);
      });
  }, []);

  var copyReferralLink = function() {
    if (referralData) {
      navigator.clipboard.writeText(referralData.referral_link);
      setSuccess('Referral link copied to clipboard!');
      setTimeout(function() { setSuccess(''); }, 3000);
    }
  };

  var shareWhatsApp = function() {
    if (referralData) {
      var message = encodeURIComponent(
        'Join me on AnkerPay Classic - the easiest way to buy and sell cryptocurrency in South Africa! ' +
        'Use my referral link: ' + referralData.referral_link
      );
      window.open('https://wa.me/?text=' + message, '_blank');
    }
  };

  var formatCurrency = function(amount) {
    return 'R' + parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 });
  };

  var formatDate = function(dateString) {
    return new Date(dateString).toLocaleDateString('en-ZA');
  };

  if (loading) {
    return React.createElement('div', { className: 'container py-16' },
      React.createElement('div', { className: 'text-center' },
        React.createElement('div', { className: 'spinner mx-auto mb-4' }),
        React.createElement('p', { className: 'text-gray-600' }, 'Loading referral data...')
      )
    );
  }

  return React.createElement('div', { className: 'container py-8' },
    React.createElement('div', { className: 'max-w-6xl mx-auto' },
      // Header
      React.createElement('div', { className: 'text-center mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Referral Program'),
        React.createElement('p', { className: 'text-gray-600' },
          'Earn R50 for every friend you refer to AnkerPay Classic!'
        )
      ),

      // Success Message
      success && React.createElement('div', { className: 'bg-green-100 text-green-700 p-4 rounded mb-6' },
        success
      ),

      React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
        // Referral Stats
        React.createElement('div', { className: 'lg:col-span-2' },
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6 mb-8' },
            React.createElement('div', { className: 'card text-center' },
              React.createElement('div', { className: 'card-body' },
                React.createElement('div', { className: 'text-3xl mb-2' }, '👥'),
                React.createElement('div', { className: 'text-2xl font-bold text-blue-600' },
                  referralData ? referralData.referral_count : 0
                ),
                React.createElement('div', { className: 'text-gray-600' }, 'Referrals')
              )
            ),
            React.createElement('div', { className: 'card text-center' },
              React.createElement('div', { className: 'card-body' },
                React.createElement('div', { className: 'text-3xl mb-2' }, '💰'),
                React.createElement('div', { className: 'text-2xl font-bold text-green-600' },
                  referralData ? formatCurrency(referralData.earnings.total) : formatCurrency(0)
                ),
                React.createElement('div', { className: 'text-gray-600' }, 'Total Earned')
              )
            ),
            React.createElement('div', { className: 'card text-center' },
              React.createElement('div', { className: 'card-body' },
                React.createElement('div', { className: 'text-3xl mb-2' }, '🏆'),
                React.createElement('div', { className: 'text-2xl font-bold text-yellow-600' },
                  leaderboard.findIndex(function(item) { return item.full_name === auth.user.full_name; }) + 1 || '-'
                ),
                React.createElement('div', { className: 'text-gray-600' }, 'Rank')
              )
            )
          ),

          // Referral Link
          React.createElement('div', { className: 'card mb-8' },
            React.createElement('div', { className: 'card-header' },
              React.createElement('h2', { className: 'text-lg font-semibold' }, 'Your Referral Link')
            ),
            React.createElement('div', { className: 'card-body' },
              referralData && React.createElement('div', null,
                React.createElement('div', { className: 'flex mb-4' },
                  React.createElement('input', {
                    type: 'text',
                    value: referralData.referral_link,
                    readOnly: true,
                    className: 'form-input flex-1 mr-2'
                  }),
                  React.createElement('button', {
                    onClick: copyReferralLink,
                    className: 'btn btn-primary'
                  }, '📋 Copy')
                ),
                React.createElement('div', { className: 'flex gap-4' },
                  React.createElement('button', {
                    onClick: shareWhatsApp,
                    className: 'btn btn-success'
                  }, '📱 Share on WhatsApp'),
                  React.createElement('button', {
                    onClick: function() {
                      var subject = encodeURIComponent('Join AnkerPay Classic');
                      var body = encodeURIComponent(
                        'Hi!\n\nI wanted to share AnkerPay Classic with you - it\'s the easiest way to buy and sell cryptocurrency in South Africa using Standard Bank ATMs.\n\nUse my referral link to get started: ' + referralData.referral_link + '\n\nHappy trading!'
                      );
                      window.location.href = 'mailto:?subject=' + subject + '&body=' + body;
                    },
                    className: 'btn btn-outline'
                  }, '✉️ Email'),
                  React.createElement('button', {
                    onClick: function() {
                      var text = encodeURIComponent(
                        'Join me on AnkerPay Classic - easy crypto trading in South Africa! ' + referralData.referral_link
                      );
                      window.open('https://twitter.com/intent/tweet?text=' + text, '_blank');
                    },
                    className: 'btn btn-outline'
                  }, '🐦 Twitter')
                )
              )
            )
          ),

          // Your Referrals
          React.createElement('div', { className: 'card' },
            React.createElement('div', { className: 'card-header' },
              React.createElement('h2', { className: 'text-lg font-semibold' }, 'Your Referrals')
            ),
            React.createElement('div', { className: 'card-body' },
              referralData && referralData.referrals.length > 0 ? referralData.referrals.map(function(referral) {
                return React.createElement('div', { 
                  key: referral.id, 
                  className: 'flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0'
                },
                  React.createElement('div', null,
                    React.createElement('div', { className: 'font-medium' }, referral.full_name),
                    React.createElement('div', { className: 'text-sm text-gray-500' },
                      'Joined: ' + formatDate(referral.joined_at)
                    )
                  ),
                  React.createElement('div', { className: 'text-green-600 font-semibold' }, '+R50')
                );
              }) : React.createElement('div', { className: 'text-center py-8' },
                React.createElement('div', { className: 'text-6xl mb-4' }, '👥'),
                React.createElement('h3', { className: 'text-lg font-medium text-gray-900 mb-2' }, 'No referrals yet'),
                React.createElement('p', { className: 'text-gray-600' },
                  'Share your referral link to start earning rewards!'
                )
              )
            )
          )
        ),

        // Leaderboard
        React.createElement('div', null,
          React.createElement('div', { className: 'card' },
            React.createElement('div', { className: 'card-header' },
              React.createElement('h2', { className: 'text-lg font-semibold' }, '🏆 Top Referrers')
            ),
            React.createElement('div', { className: 'card-body' },
              leaderboard.length > 0 ? leaderboard.map(function(user, index) {
                var isCurrentUser = user.full_name === auth.user.full_name;
                var rankIcon = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : (index + 1).toString();
                
                return React.createElement('div', { 
                  key: index, 
                  className: 'flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0' + (isCurrentUser ? ' bg-blue-50 -mx-6 px-6' : '')
                },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement('span', { className: 'text-xl mr-3 w-8 text-center' }, rankIcon),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium' + (isCurrentUser ? ' text-blue-600' : '') },
                        user.full_name + (isCurrentUser ? ' (You)' : '')
                      ),
                      React.createElement('div', { className: 'text-sm text-gray-500' },
                        user.referral_count + ' referrals'
                      )
                    )
                  ),
                  React.createElement('div', { className: 'font-semibold text-green-600' },
                    formatCurrency(user.earnings)
                  )
                );
              }) : React.createElement('p', { className: 'text-gray-500 text-center py-4' }, 'No data available')
            )
          )
        )
      ),

      // How it Works
      React.createElement('div', { className: 'mt-8 card' },
        React.createElement('div', { className: 'card-body' },
          React.createElement('h3', { className: 'font-semibold mb-4' }, '💡 How the Referral Program Works'),
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6 text-center' },
            React.createElement('div', null,
              React.createElement('div', { className: 'text-4xl mb-3' }, '🔗'),
              React.createElement('h4', { className: 'font-medium mb-2' }, 'Share Your Link'),
              React.createElement('p', { className: 'text-sm text-gray-600' },
                'Share your unique referral link with friends and family'
              )
            ),
            React.createElement('div', null,
              React.createElement('div', { className: 'text-4xl mb-3' }, '✅'),
              React.createElement('h4', { className: 'font-medium mb-2' }, 'They Sign Up'),
              React.createElement('p', { className: 'text-sm text-gray-600' },
                'When someone signs up using your link and completes verification'
              )
            ),
            React.createElement('div', null,
              React.createElement('div', { className: 'text-4xl mb-3' }, '💰'),
              React.createElement('h4', { className: 'font-medium mb-2' }, 'Earn R50'),
              React.createElement('p', { className: 'text-sm text-gray-600' },
                'You earn R50 for each successful referral - no limits!'
              )
            )
          )
        )
      )
    )
  );
}

module.exports = ReferralsPage;