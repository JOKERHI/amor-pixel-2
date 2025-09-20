
const startDate = new Date('2022-11-27T00:00:00');

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const years = Math.floor(days / 365.25);
    const months = Math.floor(years * 12 + ((days % 365.25) / 30.44));

    document.getElementById('days').textContent = days;
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
}

// Atualiza o contador imediatamente e depois a cada segundo
updateCounter();
setInterval(updateCounter, 1000);