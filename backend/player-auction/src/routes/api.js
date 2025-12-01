const express = require('express');
const router = express.Router();
const AuctionController = require('../controllers/auctionController');

const auctionController = new AuctionController();

// Route to start an auction
router.post('/auction/start', auctionController.startAuction.bind(auctionController));

// Route to place a bid
router.post('/auction/bid', auctionController.placeBid.bind(auctionController));

// Route to get auction status
router.get('/auction/status', auctionController.getAuctionStatus.bind(auctionController));

module.exports = router;