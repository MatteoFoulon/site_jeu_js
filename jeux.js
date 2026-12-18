const jeux = document.getElementById("jeux");
const ctx = jeux.getContext("2d");


function redimensionner() {
    jeux.width = window.innerWidth;
    jeux.height = window.innerHeight;
}
redimensionner();


let joueur = {
    x: 400,
    y: 400,
    taille:30,
    vitesse: 1.5
};

let ennemi = {
    x: 10,
    y: 10,
    taille: 30,
    vitesse: 1
};

// 2. On crée le carnet des touches et on écoute le clavier
let touches = {};

window.addEventListener("keydown", (e) => {
    touches[e.key] = true;
});

window.addEventListener("keyup", (e) => {
    touches[e.key] = false;
});


window.addEventListener("keydown", (e) => {
    touches[e.key.toLowerCase()] = true; }); //force a rester en minuscule

window.addEventListener("keyup", (e) => {
    touches[e.key.toLowerCase()] = false; // pour retiret la minuscul 
}); 



function boucle() {

    ctx.clearRect(0, 0, jeux.width, jeux.height);

        //courire

    if (touches["Shift"]) {
        joueur.vitesse = 3; 
    } else {
        joueur.vitesse = 1.5; 
    }

    //mouvement joueur


    if ((touches["ArrowUp"] || touches["z"]) && joueur.y > 0) {
        joueur.y -= joueur.vitesse;
    }
    if ((touches["ArrowDown"] || touches["s"]) && joueur.y < jeux.height - joueur.taille) {
        joueur.y += joueur.vitesse;
    }

    if ((touches["ArrowLeft"] || touches["q"]) && joueur.x > 0) {
        joueur.x -= joueur.vitesse;
    }
    if ((touches["ArrowRight"] || touches["d"]) && joueur.x < jeux.width - joueur.taille) {
        joueur.x += joueur.vitesse;
    }

    //mouvement ennemi

    if (ennemi.x < joueur.x) {
        ennemi.x += ennemi.vitesse
    } else if (ennemi.x > joueur.x){
        ennemi.x -= ennemi.vitesse
    }

     if (ennemi.y < joueur.y) {
        ennemi.y += ennemi.vitesse
    } else if (ennemi.y > joueur.y){
        ennemi.y -= ennemi.vitesse
    }



ctx.fillStyle = "#4CAF50";
ctx.fillRect(joueur.x, joueur.y, joueur.taille, joueur.taille);

ctx.fillStyle = "#F44336";
ctx.fillRect(ennemi.x, ennemi.y, ennemi.taille, ennemi.taille);




//les colision

if(
    joueur.x < ennemi.x + ennemi.taille &&
    joueur.x + ennemi.taille > ennemi.x &&
    joueur.y < ennemi.y + ennemi.taille &&
    joueur.y + ennemi.taille > ennemi.y
) {

let toucheX = Math.min(joueur.x + joueur.taille, ennemi.x + ennemi.taille) - Math.max(joueur.x, ennemi.x)

let toucheY = Math.min(joueur.y + joueur.taille, ennemi.y + ennemi.taille) - Math.max(joueur.y, ennemi.y)

  if (toucheX < toucheY) {
            if (ennemi.x < joueur.x) ennemi.x -= toucheX;
            else ennemi.x += toucheX;
        } else {
            if (ennemi.y < joueur.y) ennemi.y -= toucheY;
            else ennemi.y += toucheY;
        }
    }

     requestAnimationFrame(boucle);

}


boucle();