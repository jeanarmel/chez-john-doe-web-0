// L'affichage de la carte : ce fichier construit le HTML des plats.

import { formaterPrix } from '../metier/carte';

// Les éléments de la page (voir index.html). (Fournis.)
export const liste = document.querySelector("#liste-plats");
export const zoneEtat = document.querySelector("#etat-carte");
export const champRecherche = document.querySelector("#recherche");
export const selectCategorie = document.querySelector("#filtre-categorie");
export const selectTri = document.querySelector("#tri");

// ---------------------------------------------------------------------------
// US-04 : afficherPlats(plats, stocks = new Map())
//   Vide la liste, puis ajoute un <li> par plat, sur ce modèle :
//
//     <li class="plat">
//       <h3 class="plat__nom">Garba</h3>
//       <span class="plat__categorie">plat</span>
//       <span class="plat__prix">1 000 FCFA</span>
//       <span class="plat__stock">…</span>                          (US-08)
//       <button data-id="P01">Ajouter</button>                     (US-11)
//     </li>
//
//   - Lisez chaque plat par destructuration : const { id, nom, categorie, prix } = plat;
//   - Utilisez formaterPrix (metier/carte.js).
//   - Si plats est vide : affichez « Aucun plat trouvé » (US-09).
//
//   US-08 : stocks est une Map id → quantite (ou undefined si le stock n'a pas pu être chargé).
//     quantite === 0     → texte « Épuisé », classe "plat--epuise" sur le <li>, bouton disabled
//     quantite inconnue  → texte « Stock inconnu »   (pensez à ??)
//     sinon              → texte « 12 disponibles »
//
// export function afficherPlats(plats, stocks = new Map()) { … }

export function afficherPlats(plats, stocks = new Map()) {
    liste.innerHTML = '';

    for (const plat of plats) {
        const { id, nom, categorie, prix } = plat;
        const quantite = stocks.get(id);
        const epuise = quantite === 0;

        const li = document.createElement('li');

        li.className = epuise ? "plat plat--epuise" : "plat";
        li.innerHTML = `
            <li class="plat">
                <h3 class="plat__nom">${nom}</h3>
                <span class="plat__categorie">${categorie}</span>
                <span class="plat__prix">${formaterPrix(prix)}</span>
                <span class="plat__stock">${texteStock(quantite)}</span>
                <button data-id="${id}" ${epuise ? "disabled" : ""}>Ajouter</button>
            </li>
        `
        liste.append(li);
    }
}

function texteStock(quantite) {
    if (quantite === undefined) return "Stock inconnu";
    if (quantite === 0) return "Épuisé";

    return `${quantite} disponible(s)`;
}

// ---------------------------------------------------------------------------
export function afficherChargement() {
    zoneEtat.classList.remove('etat--erreur');
    zoneEtat.textContent = 'Chargement';
}

export function afficherErreur(message, reessayer) {
    zoneEtat.classList.add('etat--erreur');
    zoneEtat.textContent = `${message}`;

    const bouton = document.createElement('button');
    bouton.textContent = 'Reessayer';
    bouton.addEventListener('click', reessayer);
    zoneEtat.append(bouton);
}

export function effacerEtat() {
    zoneEtat.classList.remove('etat--erreur');
    zoneEtat.textContent = '';
}

// ---------------------------------------------------------------------------
// US-06 : remplirCategories(categories)
export function remplirCategories(categories) {
    selectCategorie.length = 1;

    for (const categorie of categories) {
        selectCategorie.append(new Option(categorie, categorie));
    }
}
