window.onload = function () {

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const response = document.getElementById("response");
    const surprise = document.getElementById("surprise");
    const hearsContainer = document.querySelector(".hearts");

    let noClickCouont = 0;

    // Floating hearts
    function createHeart() {
        const heart = document.createElement("div");

        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
        hearsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
    setInterval(createHeart, 500);

    // Confetti
    function launchConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement("div");

            confetti.style.position = "fixed";
            confetti.style.width = "8px";
            confetti.style.height = "8px";
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
            confetti.style.left = "50vw"; //start near center
            confetti.style.top = "50vh"; //start near middle
            confetti.style.opacity = 1;
            confetti.style.zIndex = 999;
            confetti.style.borderRadius = "50%";

            document.body.appendChild(confetti);

            // Random Movement
            const angle = Math.random() * 2 * Math.PI; // 0 to 3660 degrees
            const distance = Math.random() * 200 + 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance + 200;

            confetti.style.transition = "transform 2s ease-out, opacity 2s ease-out";
            setTimeout(() => {
                confetti.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 720}deg)`;
                confetti.style.opacity = 0;
            }, 10);

            setTimeout(() => {
                confetti.remove();
            }, 2000);
        }   
    }

    // Yes Button
    yesBtn.addEventListener("click", () => {
        response.textContent = "YAAAAAAY!!!!!! More cuddless, hugs, and kisses!!! 💖💖💖";
        response.style.color = "#ff4d6d";

        // Show the surprise text
        surprise.style.display = "block";

        // Hide the buttons
        document.querySelector(".buttons").style.display = "none";

        // Launch confetti
        launchConfetti();
    });

    // No Button
    // text changes
    noBtn.addEventListener("click", () => {
        noClickCouont++;
        if (noClickCouont === 1) {
            noBtn.textContent = "Are you sure?";
        } else {
            noBtn.textContent = "Really? 😢";
        }
    });

    // button runs away
    noBtn.addEventListener("click", () => {
        const buttonWidth = noBtn.offsetWidth;
        const buttonHeight = noBtn.offsetHeight;

        const maxX = window.innerWidth - buttonWidth - 500;
        const maxY = window.innerHeight - buttonHeight - 200;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        noBtn.style.position = "absolute";
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });
};