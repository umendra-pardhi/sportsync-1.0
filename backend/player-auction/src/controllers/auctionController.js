class AuctionController {
    constructor(auctionService) {
        this.auctionService = auctionService;
    }

    startAuction(req, res) {
        const { playerId, basePrice } = req.body;
        const auction = this.auctionService.startAuction(playerId, basePrice);
        res.status(200).json(auction);
    }

    placeBid(req, res) {
        const { playerId, teamLeaderId, bidAmount } = req.body;
        const result = this.auctionService.placeBid(playerId, teamLeaderId, bidAmount);
        if (result.success) {
            res.status(200).json(result);
        } else {
            res.status(400).json({ message: result.message });
        }
    }

    getAuctionStatus(req, res) {
        const { playerId } = req.params;
        const status = this.auctionService.getAuctionStatus(playerId);
        res.status(200).json(status);
    }
}

module.exports = AuctionController;