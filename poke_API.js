

document.getElementById("Boton").addEventListener("click", buscarPokemon);

async function buscarPokemon() {
    elemento_mensaje = document.getElementById("mensaje")
    elemento_mensaje.textContent = "Cargando...";
    try {

        
        const nombre = document.getElementById("Pokemon").value;
    
        const acceso_API = await fetch("https://pokeapi.co/api/v2/pokemon/" + nombre);
        const pokemon_data= await acceso_API.json();
    
        document.getElementById("nombre").textContent = "Nombre: " + pokemon_data.name;
        document.getElementById("id").textContent = "ID: " + pokemon_data.id;
        document.getElementById("altura").textContent = "Altura: " + pokemon_data.height;
        document.getElementById("peso").textContent = "Peso: " + pokemon_data.weight;
        document.getElementById("tipo").textContent = "Tipo: " + pokemon_data.types[0].type.name;

        elemento_mensaje.textContent = "";

    }
    
    catch {
       elemento_mensaje.textContent = "Pokemon no encontrado";
    }

    
    
}
