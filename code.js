const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const texto = document.querySelector('.type_writer');
const contenido = texto.textContent;
texto.textContent = "";

const audio = document.getElementById('musica');

document.addEventListener('click', () => {
    audio.play();
}, { once: true });

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});

let estrellas = [];
const colores = ["#fff", "#f2f2f2"];
let gotas = [];

/* ROSAS ORIGINALES (no cambiamos tamaños) */
let rosas = [
    { x: 0, y: 300, w: 110, h: 250 },
    { x: 0, y: 300, w: 100, h: 250 },
    { x: 0, y: 300, w: 130, h: 250 },
    { x: 0, y: 350, w: 90,  h: 200 },
    { x: 0, y: 400, w: 120, h: 150 },
    { x: 0, y: 400, w: 150, h: 150 }
];

let i = 0;

for (let i = 0; i < 250; i++) {
    estrellas.push(new Estrella());
}

for (let i = 0; i < 100; i++) {
    gotas.push(new Lluvia());
}

/* IMÁGENES */
const img = new Image();
img.src = "Luna 2.svg";

const imgFlores = new Image();
imgFlores.src = "rosa 2.svg";

img.onload = () => animar();
imgFlores.onload = () => animar();

function animar() {
    requestAnimationFrame(animar);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    estrellas.forEach(estrella => estrella.dibujar());
    gotas.forEach(lluvia => lluvia.actualizar());

    /* POSICIÓN RESPONSIVE DESDE LA DERECHA */
    let baseX;

    if (canvas.width <= 900) {
        baseX = canvas.width * 0.65;
    } else {
        baseX = 900 * 0.85; // se queda fijo
    }

    let separacion = 2;

    rosas.forEach((r, index) => {
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#fff";

        ctx.drawImage(
            imgFlores,
            baseX + index * separacion,
            r.y,
            r.w,
            r.h
        );

        ctx.restore();
    });

    /* LUNA */
    ctx.save();
    ctx.shadowBlur = 40;
    ctx.shadowColor = "rgba(255,255,200,0.8)";
    ctx.drawImage(img, 100, 80, 100, 100);
    ctx.restore();
}

animar();

/* TYPEWRITER */
function escribir() {
    if (i < contenido.length) {
        texto.textContent += contenido[i];
        i++;
        setTimeout(escribir, 80);
    }
}
escribir();