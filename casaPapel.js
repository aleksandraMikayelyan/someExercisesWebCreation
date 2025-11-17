const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,   
    output: process.stdout
});
function comprobarNombre(nombre) {
    switch(nombre.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) {
        case "tokio":
        case "nairobi":
        case "berlin":
        case "moscu":
        case "rio":
        case "helsinki":
        case "oslo":
        case "profesor":
            console.log("¡Hola, " + nombre + "! Bienvenido a La Casa de Papel.");
            break;
        default:
            console.log("Lo siento, " + nombre + ". No estás en la lista de miembros de La Casa de Papel.");
    }
}
rl.question("Ingresa tu nombre: ", function(name) {
    comprobarNombre(name);
    rl.close();
}); 
rl.on("close", () => {
    console.log("Programa terminado.");
});