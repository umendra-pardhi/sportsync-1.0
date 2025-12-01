# Player Auction System

This project is a real-time player auction system built with Node.js, Express, and Socket.IO. It allows team leaders to bid on players within a specified time frame, with the highest bid winning the player.

## Features

- Real-time bidding using Socket.IO
- Auction timer for each bidding round
- Continuous bid increments of 5, 10, 15, and more
- User-friendly interface for team leaders to place bids

## Project Structure

```
player-auction
├── src
│   ├── server.js               # Entry point of the application
│   ├── app.js                  # Express application configuration
│   ├── config
│   │   └── index.js            # Configuration settings
│   ├── controllers
│   │   └── auctionController.js # Handles auction-related requests
│   ├── services
│   │   └── auctionService.js    # Business logic for auctions
│   ├── sockets
│   │   └── auctionSocket.js     # Socket.IO event handling
│   ├── models
│   │   └── player.js            # Player data model
│   ├── routes
│   │   └── api.js               # API routes
│   ├── public
│   │   ├── index.html           # Main HTML file
│   │   ├── js
│   │   │   └── client.js        # Client-side JavaScript
│   │   └── css
│   │       └── styles.css       # Styles for the client-side application
│   └── utils
│       └── timer.js             # Utility functions for timers
├── tests
│   └── auction.test.js          # Unit tests for auction functionality
├── package.json                 # npm configuration file
├── .gitignore                   # Files to ignore in version control
└── README.md                    # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd player-auction
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000` to access the auction interface.

## Testing

To run the tests, use the following command:
```
npm test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features you'd like to add.

## License

This project is licensed under the MIT License.