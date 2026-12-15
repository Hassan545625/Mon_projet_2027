// const dateCible = new Date(2027, 0, 1, 0, 0, 0);

const jourCible = document.getElementById("jours");
const heureCible = document.getElementById("heures");
const minuteCible = document.getElementById("minutes");
const secondeCible = document.getElementById("secondes");

function mettreAjour() {
    const maintenant = new Date();
    const difference = dateCible - maintenant;

    if (difference <= 0) {
        clearInterval(minuteur);
        document.querySelector("compteur").textContent = "C'est le moment ! 🎉";
        return;
    }

    const jours = Math.floor(difference / (1000 * 60 * 60 *24));
    const heures = Math.floor((difference /(1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference /(1000 * 60 * 60)) % 60);
    const secondes = Math.floor((difference /1000) % 60);

    jourCible.textContent = String(jours).padStart(2, "0");
    heureCible.textContent = String(heures).padStart(2, "0");
    minuteCible.textContent = String(minutes).padStart(2, "0");
    secondeCible.textContent = String(secondes).padStart(2, "0");
}

const minuteur = setInterval(mettreAjour, 1000);

mettreAjour()