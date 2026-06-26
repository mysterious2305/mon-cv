
// 1. HAMBURGER MENU
// leçon Dr Diallo : querySelector + addEventListener + classList.toggle

// On sélectionne le bouton hamburger et le menu
const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#nav-links");

// Au clic sur le hamburger → on ouvre/ferme le menu
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active"); // ajoute "active" si absent, retire si présent
});

// Fermer le menu quand on clique sur un lien
const liens = document.querySelectorAll(".nav-links li a");

liens.forEach((lien) => {
    lien.addEventListener("click", () => {
        navLinks.classList.remove("active"); // retire "active" → menu se ferme
    });
});



// 2. BOUTON RETOUR EN HAUT 
// leçon Dr Diallo : addEventListener + style + classList


const btnTop = document.querySelector("#btn-top");

// On écoute le scroll de la page
window.addEventListener("scroll", () => {

    // Si on a scrollé plus de 300px vers le bas
    if (window.scrollY > 300) {
        btnTop.style.display = "block"; // on montre le bouton
    } else {
        btnTop.style.display = "none";  // on cache le bouton
    }
});

// Au clic sur le bouton → on remonte en haut
btnTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // défilement fluide
    });
});



// 3. DARK / LIGHT MODE
// leçon Dr Diallo : classList.toggle + localStorage

const toggleBtn = document.querySelector("#theme-toggle");

// Au chargement de la page → on vérifie si l'utilisateur avait choisi le mode clair
// localStorage garde l'information même après fermeture du navigateur
const modeSauvegarde = localStorage.getItem("theme");

if (modeSauvegarde === "light") {
    document.body.classList.add("light");
    toggleBtn.textContent = "☀️ Light";
}

// Au clic sur le bouton → on bascule le mode
toggleBtn.addEventListener("click", () => {

    // toggle "light" sur le body → les variables CSS changent automatiquement
    document.body.classList.toggle("light");

    // Si le body a maintenant la classe "light"
    if (document.body.classList.contains("light")) {
        toggleBtn.textContent = "☀️ Light";
        localStorage.setItem("theme", "light"); // on sauvegarde le choix
    } else {
        toggleBtn.textContent = "🌙 Dark";
        localStorage.setItem("theme", "dark");  // on sauvegarde le choix
    }
});



// 4. ANIMATIONS AU SCROLL (fade-up)
// leçon Dr Diallo : querySelectorAll + forEach + classList

const elements = document.querySelectorAll(".fade-up");

// Fonction qui vérifie si un élément est visible à l'écran
function apparaitre() {
    elements.forEach((el) => {
        const position = el.getBoundingClientRect().top;

        // Si l'élément est dans la zone visible
        if (position < window.innerHeight - 80) {
            el.classList.add("visible"); // on ajoute la classe visible
        }
    });
}

// On écoute le scroll
window.addEventListener("scroll", apparaitre);

// On appelle au chargement pour les éléments déjà visibles
apparaitre();


// 5. BARRES DE COMPÉTENCES
// leçon Dr Diallo : querySelectorAll + forEach + getAttrib

const barres = document.querySelectorAll(".skill-bar-fill");

function animerBarres() {
    barres.forEach((barre) => {

        // On lit le pourcentage écrit dans data-percent du HTML
        const pourcentage = barre.getAttribute("data-percent");

        // Position de la barre par rapport à l'écran visible
        const position = barre.getBoundingClientRect().top;

        // Si la barre est visible
        if (position < window.innerHeight - 50) {
            barre.style.width = pourcentage + "%"; // la transition CSS fait l'animation

            // On met à jour le chiffre affiché
            const parent = barre.closest(".skill-bar-item");
            const label = parent.querySelector(".skill-percent");
            label.textContent = pourcentage + "%";
        }
    });
}

window.addEventListener("scroll", animerBarres);
animerBarres();



// 6. VALIDATION DU FORMULAIRE
// leçon Dr Diallo : addEventListener + querySelector + if/else

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // empêche le rechargement de la page

    // On récupère les valeurs des champs
    const nom     = document.querySelector("input[name='name']").value;
    const email   = document.querySelector("input[name='email']").value;
    const message = document.querySelector("textarea[name='message']").value;

    // On vérifie que tous les champs sont remplis
    if (nom === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs !");
    } else {
        alert(`Merci ${nom}, votre message a bien été envoyé !`);
        form.reset(); // on vide le formulaire
    }
});