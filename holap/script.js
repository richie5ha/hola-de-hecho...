const btnAbrir = document.querySelector("#Abrir");
const btnCerrar = document.querySelector("#Cerrar");

//abrir Carta
btnAbrir.addEventListener("click", () => {
    const ElementoSuperior = document.querySelector(".superior");
    ElementoSuperior.classList.add("Abrir-superior");

    const h1 =document.querySelector("h1");
    const p =document.querySelector("p");
    h1.style.transform = "translateY(-160px)";
    p.style.transform = "translateY(-160px)";
    h1.style.transition = "transform 0.65s ease-in-out";
    p.style.transition = "transform 0.65s ease-in-out";

    const IconoCorazon = document.querySelector(".bx");
    IconoCorazon.classList.add(".bx-rotada");

    setTimeout(() => {
    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.add("Abrir-mensaje");
    ElementoSuperior.style.zIndex = "-1";
}, 700);
});

//cerrar Carta 

btnCerrar.addEventListener('click', () => {
    const ElementoSuperior = document.querySelector('.superior');
    
   

      const ElementoMensaje = document.querySelector(".mensaje");
      ElementoMensaje.classList.remove("Abrir-mensaje");

    setTimeout(() => {

    const h1 =document.querySelector("h1");
    const p =document.querySelector("p");
    h1.style.transform = "translateY(0)";
    p.style.transform = "translateY(0)";

   
    const IconoCorazon = document.querySelector(".bx");
    IconoCorazon.classList.remove(".bx-rotada");

    ElementoSuperior.style.zIndex = "0";
     ElementoSuperior.classList.remove("Abrir-superior");
      }, 700);

  
});

// Con Click Carta
const contenedor = document.querySelector("#AbrirContenedor");
contenedor.addEventListener("click", () => {
    const ElementoSuperior = document.querySelector('.superior');
    ElementoSuperior.classList.add("Abrir-superior");

    const h1 =document.querySelector("h1");
    const p =document.querySelector("p");
    h1.style.transform = "translateY(-160px)";
    p.style.transform = "translateY(-160px)";
    h1.style.transition = "transform 0.65s ease-in-out";
    p.style.transition = "transform 0.65s ease-in-out";

    const IconoCorazon = document.querySelector(".bx");
    IconoCorazon.classList.add("bx-rotada");

    setTimeout(() => {
    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.add("Abrir-mensaje");
    
}, 700);
});