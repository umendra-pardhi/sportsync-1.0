const config = {
    PORT: process.env.PORT || 3000,
    DB_URI: process.env.DB_URI || 'mongodb://localhost:27017/player-auction',
    AUCTION_DURATION: 60, // in seconds
    BID_INCREMENT: [5, 10, 15], // allowed bid increments
};

module.exports = config;