document.addEventListener("DOMContentLoaded", function () {
    function updateCountdown() {
        const now = new Date();
        const eventDate = new Date("2025-11-15T19:00:00");
        const timeDiff = eventDate - now;

        if (timeDiff <= 0) {
            clearInterval(countdownInterval);
            document.getElementById("countdown").innerHTML = "<p>Event has started!</p>";
            return;
        }

        const seconds = Math.floor((timeDiff / 1000) % 60);
        const minutes = Math.floor((timeDiff / 1000 / 60) % 60);
        const hours = Math.floor((timeDiff / (1000 * 60 * 60)) % 24);
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const months = Math.floor(days / 30);
        const years = Math.floor(months / 12);

        document.querySelector(".countdown-second").textContent = seconds;
        document.querySelector(".countdown-minute").textContent = minutes;
        document.querySelector(".countdown-hour").textContent = hours;
        document.querySelector(".countdown-day").textContent = days % 30;
        document.querySelector(".countdown-month").textContent = months % 12;
        document.querySelector(".countdown-year").textContent = years;
    }

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
});

(function ($) {
    "use strict";
      $('.sakura-falling').sakura();
})(jQuery);