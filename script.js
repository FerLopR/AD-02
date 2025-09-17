//Modifica el primer "Hola mundo" de h1 para que diga "Adiós"
const primerH1 = document.querySelector("h1");
primerH1.textContent = "Adiós";

//  Cambia el color de la fuente de un encabezado a naranja
const primerH2 = document.querySelector("h2");
primerH2.style.color = "orange";

// Cambiar un encabezado clickeable que cambie su color a marrón
const nuevoH2 = document.createElement("h2");
nuevoH2.textContent = "Haz clic aquí para cambiarme a marrón";
nuevoH2.style.cursor = "pointer"; // para que parezca clickeable

// Añadimos un evento para cambiar el color al hacer clic
nuevoH2.addEventListener("click", function() {
    this.style.color = "brown";
});
// Insertamos el nuevo encabezado en el body
document.body.appendChild(nuevoH2);
