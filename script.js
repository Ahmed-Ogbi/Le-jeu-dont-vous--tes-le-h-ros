// == Variables scènes ==

let texteForet = 'Le héros poursuit un ogre monstrueux qui a enlevé la fille du forgeron. Il l\'a suivie jusque dans une forêt dense et inquiétante. Les arbres étouffent la lumière et chaque craquement de branche lui rappelle la présence de l\'ogre et le danger pour la jeune fille. Vous avancez à pas silencieux dans la forêt, vos yeux scrutant chaque ombre. L\'ogre est proche et, quelque part dans cette obscurité, la fille du forgeron est prisonnière. Devant vous, le chemin se divise : à gauche, une caverne sombre et étroite, d\'où s\'échappent des échos inquiétants. À droite, une construction en pierre ancienne, peut-être un fort ou une tour, qui semble encore habitée.';

let texteTour = 'Après avoir choisi le chemin à droite dans la forêt, le héros arrive devant une tour en pierre ancienne. Malgré son apparence abîmée par le temps, la tour semble habité : de la fumée s\'échappe d\'une cheminée branlante, et on entend des craquements venant de l\'intérieur. L\'air est lourd et chargé de tension. L\'ogre pourrait s\'y trouver, et la fille du forgeron être retenue à l\'intérieur ou à proximité. Vous vous tenez devant la tour. Ses murs sont couverts de lierre, et certaines pierres semblent prêtes à tomber. Pourtant, des signes de vie sont présents : une lumière vacille à travers une fenêtre fissurée et de petits bruits proviennent de l\'intérieur. Devant vous, le chemin se divise à nouveau.';

let texteTourFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux de retourner en arrière ou d\'avancer vers la clairrière';

let textePrairie = 'Après avoir quitté la tour, le héros s\'avance dans une clairière lugubre. Au bout, un lac noir reflète à peine les arbres environnants. Plus il s\'approche, plus l\'obscurité devient oppressante. Vous avancez dans la clairière. Un lac noir se dessine devant vous, et l\'air devient glacial. Soudain, le noir total vous engloutit. Une force invisible vous attire vers le lac…';

let textePrairieLumiere = 'Une épée scintillante surgit du lac, et une femme fantomatique apparaît, vous poussant doucement vers l\'arme. Votre cœur bat à tout rompre, et vous sentez la présence menaçante derrière vous. Au dernier moment, vous réussissez à vous écarter de la femme fantomatique, utilisant un mouvement rapide et précis. La femme s\'empale sur l\'épée à votre place, disparaissant dans un cri silencieux. Vous récupérez l\'épée et l\'ajoutez à votre inventaire, tremblant mais vivant. Sur la droite, vous appercevez une vieille batisse en bois !';

let textePrairieFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux d\'aller voir la batisse ou de retourner en arrière !';

let textePrairieMort = 'Le noir total l\'engloutit. Le héros meurt mystérieusement, sans jamais savoir ce qui l\'a frappé.';

let texteBat = 'Après avoir traversé le lac et récupéré l\'épée, le héros arrive devant une vieille bâtisse en bois, délabrée par le temps. Les planches grincent sous le vent, et la structure semble prête à s\'effondrer. En s\'approchant, le héros remarque sur la façade une étrange gravure sur la cheminée, qui semble être une énigme. La bâtisse semble abandonnée depuis des décennies. Cependant, en observant de plus près, vous découvrez une énigme gravée sur la pierre de la cheminée : <br /> "Je suis levé pour protéger, <br /> Je repousse ce qui menace. <br /> Sans moi, le courage ne suffit pas. <br /> Qui suis-je ?"';

let texteBatBouclier = 'La cheminée en pierre s\'ouvre lentement, révélant une cachette secrète. À l\'intérieur se trouve un bouclier en acier, que le héros ajoute à son inventaire. Le héros est désormais mieux protégé pour le combat final contre l\'ogre.';

let texteBatFini = 'Je n\'ai plus rien à faire ici. Il va être temps d\'aller voir ce qu\'il se passe dans la grotte !';

let texteBatMort = 'Une force mystérieuse surgit de la bâtisse, et le héros est instantanément désintégré, disparu dans un éclair de lumière noire.';

let texteMagicien = 'Le héros monte tout en haut de la tour. Au sommet, il découvre un magicien étrange, apparemment fou mais bienveillant. Vous atteignez le sommet de la tour. Devant vous se tient un magicien à l\'allure dégingandée, ses vêtements flottant comme animés par un souffle invisible. Il vous sourit et vous invite à vous asseoir. "Ah, enfin un visiteur !", dit-il d\'une voix chantante. "Prenez donc une collation et une boisson chaude, vous en aurez besoin pour la suite." Après quelques instants, le magicien vous conduit vers le balcon. De là, vous apercevez la caverne sombre de la forêt. "Là-bas vit l\'ogre qui a enlevé la fille du forgeron. Il est féroce et la caverne est truffée de pièges. Aucune lumière ne pénètre dans son antre. Si vous voulez survivre et espérer secourir la jeune fille, vous aurez besoin d\'un objet utile… Mais pour l\'obtenir, vous devez répondre à mon énigme :" <br/> "Je ne peux pas être vue, <br/> mais je guide tous les pas. <br/> Sans moi, le voyageur se perd. <br/> Qui suis-je ?"';

let texteMagicienLumiere = 'Le magicien sourit et vous tend un objet magique lumineux (orbe de lumière), ajouté à votre inventaire. Il explique que cet objet permettra d\'éclairer la caverne et d\'éviter les pièges. Le héros redescend en bas de la tour.';

let texteMagicienMort = 'Le visage du magicien se tord, son rire devient hystérique. Il pousse soudain le héros du balcon. Le héros meurt de la chute, fin dramatique immédiate.';

let texteGrotte = 'Le héros se tient devant l\'entrée de la caverne qu\'il avait repérée depuis la tour. L\'air à l\'intérieur est glacial, et une obscurité totale règne à l\'intérieur. Les murs sont humides et le sol irrégulier, et chaque bruit résonne de façon inquiétante. Vous pénétrez dans la caverne. L\'obscurité est totale, et l\'air est lourd. Le moindre pas est dangereux et les échos de vos mouvements vous font frissonner. Vous savez que l\'ogre vit quelque part plus loin.';

let texteGrotteLumiere = 'La caverne s\'illumine grâce à l\'objet lumineux. Vous pouvez voir clairement le chemin, éviter les pièges et avancer sans encombre. La progression vers le cœur de la caverne et l\'ogre devient possible.';

let texteGrotteMort = 'L\'obscurité totale vous empêche de voir quoi que ce soit. Vous avancez, mais votre pied heurte un trou rempli de pics en bois que vous ne pouviez pas voir. Vous tombez et êtes mortellement blessé, vous êtes mort !';

let texteOgre = 'Le héros arrive dans une grande salle humide et sombre, éclairée par le feu de la marmite bouillante. La fille du forgeron est enfermée dans une cage en bois au fond de la salle. L\'ogre, énorme et menaçant, s\'active autour de sa marmite, certainement pour y préparer un repas macabre. Alors que vous entrez dans la pièce, l\'ogre vous voit Il se redresse, massue à la main, et pousse un grondement guttural. "Ah… un invité imprévu ! Vous allez rejoindre votre amie ici !" Il s\'avance vers vous, sa massue prête à frapper. La tension est à son comble…';

let texteOgreVaincu = 'Le héros attaque avec son épée. L\'ogre tente de l\'éviter et lui assène un coup de massue. Grâce au bouclier, le héros bloque le coup puissant. Profitant de l\'ouverture, il contre-attaque et transperce le cœur de l\'ogre avec son épée. L\'ogre s\'effondre, vaincu. Le héros libère la fille du forgeron de sa cage. Elle est saine et sauve, et l\'aventure se termine triomphalement.';

let texteOgreSansArme = 'Le héros tente de se défendre, mais il est complètement désarmé. L\'ogre l\'attrape sans effort, le ligote et le place dans la marmite avec la fille du forgeron.';

let texteOgreSansBouclier = 'Le héros frappe de toutes ses forces avec son épée. L\'ogre esquive habilement et riposte d\'un violent coup de massue, tuant instantanément le héros !';

// == Variables globales ==

let inventory = [];

const IMG = {
    debut: "img/start-game.jpg",
    foret: "img/foret.jpg",
    tour: "img/tour.jpg",
    magicien: "img/magicien.jpg",
    prairie: "img/prairie.jpg",
    noir: "img/fond-noir.jpg",
    bat: "img/batiment.jpg",
    grotte: "img/grotte.jpg",
    ogre: "img/ogre.jpg",
    mort: "img/died.jpg",
    victoire: "img/victoire.jpg"
};

const OBJETS = {
    lumiere: "img/lumiere.png",
    epee: "img/epee.png",
    bouclier: "img/bouclier.png"
};

// == Fonctions globales ==

// Fonction qui ajoute un choix cliquable dans la page
function creerChoix(texte, action) {
    const p = document.createElement("p");
    p.textContent = texte;
    p.onclick = action;
    elChoix.appendChild(p);
}

// Fonction qui affiche une scène : image, texte, puis les choix
function afficher(image, texte, choix) {
    elImage.src = image;
    elTexte.innerHTML = texte;
    elChoix.innerHTML = "";

    choix.forEach(c => creerChoix(c.texte, c.action));
}

// Fonction qui attend 3 secondes (sans rien afficher)
function decompte(secondes, suite) {
    elChoix.innerHTML = "";
    setTimeout(suite, secondes * 1000);
}

// Fonction qui affiche la scène de la mort
function mort(texte) {
    elTexte.innerHTML = texte;

    decompte(3, () => {
        // Met à jour l'image
        elImage.src = IMG.mort;

        // Met à jour le texte
        elTexte.innerHTML =
            "<h1 style='color:red;text-align:center;'>YOU DIED</h1>" +
            "<p style='text-align:center;'>" + texte + "</p>";

        // Vide les anciens choix puis ajoute le bouton pour recommencer
        elChoix.innerHTML = "";
        creerChoix("RECOMMENCER", accueil);

        // Animation 1 : l'image de mort apparaît en zoom, le texte en fondu
        elImage.animate(
            [{ transform: "scale(0.6)", filter: "brightness(3)" }, { transform: "scale(1)", filter: "brightness(1)" }],
            { duration: 1000, easing: "ease-out" }
        );
        elTexte.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1500 });
    });
}

// Fonction qui affiche la scène de la victoire
function victoire(texte) {
    elTexte.innerHTML = texte;

    decompte(3, () => {
        elImage.src = IMG.victoire;
        elTexte.innerHTML =
            "<h1 style='text-align:center;'>YOU WIN</h1>" +
            "<p style='text-align:center;'>" + texte + "</p>";

        elChoix.innerHTML = "";
        creerChoix("REJOUER", accueil);

        // Animation 2 : l'image de victoire pulse en brillant
        elImage.animate(
            [
                { transform: "scale(1)", filter: "brightness(1)" },
                { transform: "scale(1.08)", filter: "brightness(1.4)" },
                { transform: "scale(1)", filter: "brightness(1)" }
            ],
            { duration: 1500, iterations: 3 }
        );
        elTexte.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1500 });
    });
}

// Fonction de gestion des images dans l'inventaire
function inventoryImg(item) {
    if (inventory.includes(item)) return;
    inventory.push(item);

    const img = document.createElement("img");
    img.src = OBJETS[item];
    img.alt = item;
    img.title = item;
    elInv.appendChild(img);
}

// Fonction qui affiche l'accueil
function accueil() {
    inventory = [];
    elInv.innerHTML = "";

    afficher(
        IMG.debut,
        'Bienvenue dans le jeu dont vous êtes le héros.<br><br>Clique sur "START GAME" pour commencer.',
        [{ texte: "START GAME", action: demarrer }]
    );
}

function demarrer() {
    elTexte.innerHTML = "La partie commence... préparez-vous.";
    decompte(3, sceneForet);
}

// == Fonctions scènes ==

// Fonction qui affiche la scène de la forêt
function sceneForet() {
    afficher(IMG.foret, texteForet, [
        { texte: "Aller à gauche vers la caverne obscure", action: sceneGrotte },
        { texte: "Aller à droite vers la construction en pierre", action: sceneTour }
    ]);
}

// Fonction qui affiche la scène de la tour
function sceneTour() {
    if (inventory.includes("lumiere")) {
        afficher(IMG.tour, texteTourFinie, [
            { texte: "En arrière : revenir vers la forêt", action: sceneForet },
            { texte: "À droite : partir vers la clairière", action: scenePrairie }
        ]);
        return;
    }

    afficher(IMG.tour, texteTour, [
        { texte: "À gauche : rentrer dans la tour", action: sceneMagicien },
        { texte: "À droite : partir vers la clairière", action: scenePrairie },
        { texte: "En arrière : revenir vers la forêt", action: sceneForet }
    ]);
}

// Fonction qui affiche la scène de la prairie
function scenePrairie() {
    if (!inventory.includes("lumiere")) {
        elImage.src = IMG.noir;
        mort(textePrairie + " " + textePrairieMort);
        return;
    }

    if (inventory.includes("epee")) {
        afficher(IMG.prairie, textePrairieFinie, [
            { texte: "Aller voir la bâtisse", action: sceneBat },
            { texte: "Retourner en arrière vers la tour", action: sceneTour }
        ]);
        return;
    }

    inventoryImg("epee");
    afficher(IMG.prairie, textePrairie + " " + textePrairieLumiere, [
        { texte: "Continuer vers le vieux bâtiment en bois", action: sceneBat },
        { texte: "Retourner en arrière vers la tour", action: sceneTour }
    ]);
}

// Fonction qui affiche la scène du bâtiment
function sceneBat() {
    if (inventory.includes("bouclier")) {
        afficher(IMG.bat, texteBatFini, [
            { texte: "Retourner en arrière vers la prairie", action: scenePrairie }
        ]);
        return;
    }

    afficher(IMG.bat, texteBat, [
        { texte: "Le casque", action: () => mort(texteBatMort) },
        {
            texte: "Le bouclier",
            action: () => {
                inventoryImg("bouclier");
                afficher(IMG.bat, texteBatBouclier, [
                    { texte: "Retourner en arrière vers la prairie", action: scenePrairie }
                ]);
            }
        },
        { texte: "L'épée", action: () => mort(texteBatMort) }
    ]);
}

// Fonction qui affiche la scène du magicien
function sceneMagicien() {
    afficher(IMG.magicien, texteMagicien, [
        { texte: "Le vent", action: () => mort(texteMagicienMort) },
        {
            texte: "La lumière",
            action: () => {
                inventoryImg("lumiere");
                afficher(IMG.magicien, texteMagicienLumiere, [
                    { texte: "Retourner dans la forêt pour prendre le chemin de la caverne", action: sceneForet },
                    { texte: "Aller vers la plaine", action: scenePrairie }
                ]);
            }
        },
        { texte: "L'ombre", action: () => mort(texteMagicienMort) }
    ]);
}

// Fonction qui affiche la scène de la grotte
function sceneGrotte() {
    if (!inventory.includes("lumiere")) {
        elImage.src = IMG.noir;
        mort(texteGrotte + " " + texteGrotteMort);
        return;
    }

    afficher(IMG.grotte, texteGrotte + " " + texteGrotteLumiere, [
        { texte: "Avancer prudemment plus profondément vers l'ogre", action: sceneOgre },
        { texte: "Retourner en arrière vers la forêt", action: sceneForet }
    ]);
}

// Fonction qui affiche la scène de l'ogre
function sceneOgre() {
    afficher(IMG.ogre, texteOgre, [
        { texte: "Attaquer l'ogre", action: combat }
    ]);
}

// Fonction qui gère la fin selon l'inventaire
function combat() {
    if (inventory.includes("epee") && inventory.includes("bouclier")) {
        victoire(texteOgreVaincu);
    } else if (inventory.includes("epee")) {
        mort(texteOgreSansBouclier);
    } else {
        mort(texteOgreSansArme);
    }
}

// == Éléments du dom réutilisable ==

const elImage = document.getElementById("scene-image");
const elTexte = document.getElementById("story-text");
const elChoix = document.getElementById("choices");
const elInv = document.getElementById("inventory");

// == Code ==

document.addEventListener("DOMContentLoaded", () => {
    accueil();
});