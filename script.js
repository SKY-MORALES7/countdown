const Days = document.getElementById("days")
const Hours = document.getElementById("hours")
const Minutes = document.getElementById("minutes")
const Seconds = document.getElementById("seconds")

function getNextMonthDate() {
    const now = new Date();

    // Calculate next month (0–11)
    let nextMonth = now.getMonth() + 1;
    let year = now.getFullYear();

    // If we are in December, next month is January of the next year
    if (nextMonth === 12) {
        nextMonth = 0;
        year++;
    }

    return new Date(year, nextMonth, 1, 0, 0, 0);
}

let targetDate = getNextMonthDate();

function timer() {
    const currentDate = new Date();
    const distance = targetDate - currentDate;

    if (distance <= 0) {
        // When countdown ends, set new target for the next month
        targetDate = getNextMonthDate();
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const m = Math.floor((distance / (1000 * 60)) % 60);
    const s = Math.floor((distance / 1000) % 60);

    Days.innerHTML = d;
    Hours.innerHTML = h;
    Minutes.innerHTML = m;
    Seconds.innerHTML = s;
}

timer();
setInterval(timer, 1000);
