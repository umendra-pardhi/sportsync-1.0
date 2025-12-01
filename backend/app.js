const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static("public"));

let currentPlayer = null;
let currentBid = 0;
let highestBidder = null;
let auctionInterval = null;
let timeLeft = 60;

io.on("connection", (socket) => {
    console.log("Team connected:", socket.id);

    // Team joins auction
    socket.on("joinAuction", (teamName) => {
        socket.teamName = teamName;
        console.log(`${teamName} joined`);
    });

    // Start new player auction
    socket.on("startPlayerAuction", (player) => {
        currentPlayer = player;
        currentBid = player.basePrice;
        highestBidder = null;
        timeLeft = 60;

        io.emit("auctionStarted", {
            player,
            currentBid,
            timeLeft
        });

        if (auctionInterval) clearInterval(auctionInterval);

        auctionInterval = setInterval(() => {
            timeLeft--;
            io.emit("timeUpdate", timeLeft);

            if (timeLeft <= 0) {
                clearInterval(auctionInterval);
                io.emit("auctionEnded", {
                    winner: highestBidder,
                    price: currentBid,
                    player: currentPlayer
                });
            }
        }, 1000);
    });

    // Handle Bids
    socket.on("placeBid", (amount) => {
        if (!currentPlayer) return;

        currentBid += amount;
        highestBidder = socket.teamName;

        io.emit("newBid", {
            team: socket.teamName,
            bid: currentBid
        });
    });

    socket.on("disconnect", () => {
        console.log("Team disconnected:", socket.id);
    });
});

server.listen(3000, () => {
    console.log("Auction server running on http://localhost:3000");
});
