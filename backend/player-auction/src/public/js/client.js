const socket = io();

let currentBid = 0;
let auctionActive = false;
let timer;

document.getElementById('bidButton').addEventListener('click', function() {
    const bidAmount = parseInt(document.getElementById('bidInput').value);
    if (auctionActive && bidAmount > currentBid) {
        socket.emit('placeBid', bidAmount);
        document.getElementById('bidInput').value = '';
    } else {
        alert('Bid must be higher than the current bid and auction must be active.');
    }
});

socket.on('auctionStarted', function(basePrice) {
    auctionActive = true;
    currentBid = basePrice;
    document.getElementById('currentBid').innerText = `Current Bid: $${currentBid}`;
    startTimer();
});

socket.on('newBid', function(bid) {
    currentBid = bid;
    document.getElementById('currentBid').innerText = `Current Bid: $${currentBid}`;
});

socket.on('auctionEnded', function(winner) {
    auctionActive = false;
    clearInterval(timer);
    alert(`Auction ended! Winner: ${winner}`);
});

function startTimer() {
    let timeLeft = 60; // 1 minute countdown
    timer = setInterval(function() {
        if (timeLeft <= 0) {
            clearInterval(timer);
            socket.emit('endAuction');
        } else {
            timeLeft--;
            document.getElementById('timer').innerText = `Time Left: ${timeLeft} seconds`;
        }
    }, 1000);
}