const dateCible = new Date(2026, 11, 25, 0, 0, 0);

const jourCible = document.getElementById("jours");
const heureCible = document.getElementById("heures");
const minuteCible = document.getElementById("minutes");
const secondeCible = document.getElementById("secondes");

function mettreAjour() {
    const maintenant = new Date();
    const difference = dateCible - maintenant;

    if (difference <= 0) {
        clearInterval(minuteur);
        document.querySelector(".compteur").textContent = "🎄 Joyeux Noël ! 🎄";
        return;
    }

    const jours = Math.floor(difference / (1000 * 60 * 60 *24));
    const heures = Math.floor((difference /(1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference /(1000 * 60)) % 60);
    const secondes = Math.floor((difference /1000) % 60);

    jourCible.textContent = String(jours).padStart(2, "0");
    heureCible.textContent = String(heures).padStart(2, "0");
    minuteCible.textContent = String(minutes).padStart(2, "0");
    secondeCible.textContent = String(secondes).padStart(2, "0");
}

const minuteur = setInterval(mettreAjour, 1000);

mettreAjour()

const neige = document.getElementById("neige");

for (let i = 0; i < 150; i++) {
    const flocon = document.createElement("div");
    flocon.classList.add("flocon");
    flocon.textContent = "❄";
    flocon.style.left = Math.random() * 100 + "vw";
    flocon.style.fontSize = 10 + Math.random() * 20 + "prix";
    flocon.style.opacity = 0.4 + Math.random() * 0.6;
    flocon.style.animationDuration = 3 + Math.random() * 4 + "s";
    flocon.style.animationDelay = Math.random() * 2 + "s"
    neige.appendChild(flocon);
}

const musique = document.getElementById("musique");
const buttonMusique = document.getElementById("btn-musique");

buttonMusique.addEventListener( "click", () => {
    if (musique.paused) {
        musique.play();
        buttonMusique.textContent = "⏸ Pause";
    } else {
        musique.pause();
        buttonMusique.textContent = "🎵 Musique";
    }
});