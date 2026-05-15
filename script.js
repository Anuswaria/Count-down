// Set target date
const endDate = new Date("May 15, 2026 11:30:00").getTime();

// Update every second
const timer = setInterval(function () {

    const now = new Date().getTime();
    const distance = endDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display result
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // If time ends
    if (distance < 0) {
        clearInterval(timer);
        document.querySelector(".countdown").innerHTML = "EXPIRED";
    }

}, 1000);