
// ==================================
// 1. RECUPERATION DES ELEMENTS
// ==================================

const pageAccueil = document.getElementById("page-accueil");
const pageMessage = document.getElementById("page-message");
const pageCoordinates = document.getElementById("page-coordinates");
const pageFinale = document.getElementById("page-finale");

const openButton = document.getElementById("open-message");
const giftButton = document.getElementById("gift-button");
const coordinatesButton = document.getElementById("coordinates-button");
const closeCoordinatesButton = document.getElementById("close-coordinates");
const backButton = document.getElementById("back-button");
const restartButton = document.getElementById("restart-button");


// ==================================
// 2. PERSONNALISATION DU VISITEUR
// ==================================

const parameters = new URLSearchParams(window.location.search);

const nom = parameters.get("nom");

if (nom && nom.trim() !== "") {

    document.getElementById("personalized-title").textContent =
        `Bon ${nom.trim()}... parlons de mon cadeau. 😂`;

}


// ==================================
// 3. INFORMATIONS BANCAIRES
// ==================================

const iban = "MA64181330211119125904000328";

const rib = "181330211119125904000328";

const swift = "BCPOMAMC";


// ==================================
// 4. FONCTION POUR CHANGER DE PAGE
// ==================================

function afficherPage(page) {

    pageAccueil.classList.remove("active");
    pageMessage.classList.remove("active");
    pageCoordinates.classList.remove("active");
    pageFinale.classList.remove("active");

    page.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==================================
// 5. OUVRIR LE MESSAGE
// ==================================

openButton.addEventListener("click", function () {

    afficherPage(pageMessage);

});


// ==================================
// 6. REDIRECTION WESTERN UNION
// ==================================

giftButton.addEventListener("click", function () {

    window.location.href =
        "https://www.leetchi.com/fr/c/cadeau-3699794856?u=7cc6d493-688b-4229-9aee-01a2b91f2cce&utm_source=copylink&utm_medium=social_sharing";

});


// ==================================
// 7. AFFICHER LES COORDONNEES
// ==================================

coordinatesButton.addEventListener("click", function () {

    afficherPage(pageCoordinates);

});


// ==================================
// 8. COPIER LES INFORMATIONS BANCAIRES
// ==================================

async function copierInformation(information, nomInformation) {

    const status = document.getElementById("copy-status");

    try {

        await navigator.clipboard.writeText(information);

        status.textContent =
            `${nomInformation} copié avec succès ! ✓`;

    } catch (error) {

        status.textContent =
            "Impossible de copier. Réessaie.";

    }

}


// ==================================
// 9. BOUTON COPIER IBAN
// ==================================

document.getElementById("copy-iban").addEventListener("click", function () {

    copierInformation(iban, "IBAN");

});


// ==================================
// 10. BOUTON COPIER RIB
// ==================================

document.getElementById("copy-rib").addEventListener("click", function () {

    copierInformation(rib, "RIB");

});


// ==================================
// 11. BOUTON COPIER SWIFT
// ==================================

document.getElementById("copy-swift").addEventListener("click", function () {

    copierInformation(swift, "Code SWIFT");

});


// ==================================
// 12. RETOUR AU MESSAGE
// ==================================

closeCoordinatesButton.addEventListener("click", function () {

    afficherPage(pageMessage);

});


// ==================================
// 13. RETOUR A L'ACCUEIL
// ==================================

backButton.addEventListener("click", function () {

    afficherPage(pageAccueil);

});


// ==================================
// 14. RECOMMENCER
// ==================================

restartButton.addEventListener("click", function () {

    afficherPage(pageAccueil);

});
