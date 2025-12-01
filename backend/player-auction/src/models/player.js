class Player {
    constructor(name, basePrice) {
        this.name = name;
        this.basePrice = basePrice;
        this.currentBid = basePrice;
        this.highestBidder = null;
    }

    placeBid(bidAmount, bidder) {
        if (bidAmount > this.currentBid) {
            this.currentBid = bidAmount;
            this.highestBidder = bidder;
            return true;
        }
        return false;
    }

    getCurrentBid() {
        return this.currentBid;
    }

    getHighestBidder() {
        return this.highestBidder;
    }
}

module.exports = Player;