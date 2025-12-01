const request = require('supertest');
const app = require('../src/app');
const { AuctionService } = require('../src/services/auctionService');

describe('Auction System', () => {
    let auctionService;

    beforeEach(() => {
        auctionService = new AuctionService();
    });

    test('should start an auction', async () => {
        const response = await request(app).post('/api/auction/start').send({
            playerId: '1',
            basePrice: 100
        });
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Auction started successfully');
    });

    test('should place a bid', async () => {
        await auctionService.startAuction('1', 100);
        const response = await request(app).post('/api/auction/bid').send({
            playerId: '1',
            teamId: 'team1',
            bidAmount: 105
        });
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Bid placed successfully');
    });

    test('should not allow bid lower than current highest bid', async () => {
        await auctionService.startAuction('1', 100);
        await auctionService.placeBid('1', 'team1', 105);
        const response = await request(app).post('/api/auction/bid').send({
            playerId: '1',
            teamId: 'team2',
            bidAmount: 100
        });
        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Bid must be higher than the current highest bid');
    });

    test('should retrieve auction status', async () => {
        await auctionService.startAuction('1', 100);
        await auctionService.placeBid('1', 'team1', 105);
        const response = await request(app).get('/api/auction/status/1');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('highestBid', 105);
        expect(response.body).toHaveProperty('highestBidder', 'team1');
    });
});