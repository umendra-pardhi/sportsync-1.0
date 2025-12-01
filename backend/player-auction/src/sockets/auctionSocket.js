const auctionService = require('../services/auctionService');

module.exports = (io) => {
    let currentAuction = null;

    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        socket.on('startAuction', (player) => {
            currentAuction = {
                player,
                highestBid: player.basePrice,
                highestBidder: null,
                bids: [],
                endTime: Date.now() + 60000 // 1 minute auction
            };
            io.emit('auctionStarted', currentAuction);
        });

        socket.on('placeBid', (bid) => {
            if (!currentAuction || Date.now() > currentAuction.endTime) {
                socket.emit('auctionEnded', 'Auction has ended or not started.');
                return;
            }

            const validBid = auctionService.validateBid(currentAuction, bid);
            if (validBid) {
                currentAuction.highestBid = bid.amount;
                currentAuction.highestBidder = socket.id;
                currentAuction.bids.push(bid);
                io.emit('newBid', currentAuction);
            } else {
                socket.emit('bidError', 'Invalid bid. Please increase your bid by 5, 10, 15, etc.');
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};