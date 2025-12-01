class AuctionService {
    constructor() {
        this.players = new Map(); // Map to hold player data
    }

    addPlayer(player) {
        this.players.set(player.id, player);
    }

    getPlayer(playerId) {
        return this.players.get(playerId);
    }

    placeBid(playerId, bidAmount, bidderId) {
        const player = this.getPlayer(playerId);
        if (!player) {
            throw new Error('Player not found');
        }

        if (bidAmount <= player.currentBid) {
            throw new Error('Bid must be higher than the current bid');
        }

        player.currentBid = bidAmount;
        player.highestBidder = bidderId;
        return player;
    }

    validateBidIncrement(bidAmount, currentBid) {
        const increment = bidAmount - currentBid;
        return increment >= 5 && increment % 5 === 0;
    }

    startAuction(playerId) {
        const player = this.getPlayer(playerId);
        if (!player) {
            throw new Error('Player not found');
        }

        player.currentBid = player.basePrice;
        player.highestBidder = null;
        player.auctionEndTime = Date.now() + 60000; // 1 minute auction
    }

    isAuctionActive(playerId) {
        const player = this.getPlayer(playerId);
        if (!player) {
            throw new Error('Player not found');
        }

        return Date.now() < player.auctionEndTime;
    }

    getAuctionStatus(playerId) {
        const player = this.getPlayer(playerId);
        if (!player) {
            throw new Error('Player not found');
        }

        return {
            currentBid: player.currentBid,
            highestBidder: player.highestBidder,
            auctionEndTime: player.auctionEndTime,
            isActive: this.isAuctionActive(playerId),
        };
    }
}

module.exports = AuctionService;