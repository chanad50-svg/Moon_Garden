class Estrella
{

    constructor()
    {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radio = Math.random() * 1.5;
        this.color = colores[Math.floor(Math.random() * colores.length)];
        this.brilla = Math.random() < 0.3;
    }


    dibujar()
    {
        ctx.beginPath();
        if(this.brilla){
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#fff"
        }else{
            ctx.shadowBlur = 0;
        }

        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radio, Math.PI * 2, 0)
        ctx.fillStyle = this.color
        ctx.fill();
        ctx.closePath();
    }
}

class Lluvia {

    constructor()
    {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.alto = 6;
        this.ancho = 1;
        this.velocidadX = 1;
        this.velocidadY = 1;
        this.color = "rgba(173, 216, 230, 0.8)";
    }

    actualizar()
    {
        this.animarLluvia()
        this.dibujarLluvia()
    }

    animarLluvia()
    {
        if(this.y + this.alto > canvas.height || this.x + this.ancho > canvas.width)
        {
            this.y = -this.alto;
            this.x = Math.random() * canvas.width;

        } 

        this.x -=  this.velocidadX - .7;
        this.y += this.velocidadY;
    }

    dibujarLluvia()
    {
        ctx.beginPath();
        ctx.ellipse(
            this.x, this.y, this.ancho , this.alto,  10, 0, Math.PI * 2);
        ctx.fillStyle = this.color;

        ctx.fill();
        ctx.closePath();
    }
}