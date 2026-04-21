const epochEl = document.getElementById('epoch-time');

function tick() {
    epochEl.textContent = Date.now();
}

tick();

setInterval(tick, 1000);