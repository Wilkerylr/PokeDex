document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("buscar").addEventListener("click", function(event) {
        console.log("Botón de búsqueda clickeado");
        event.preventDefault();
        buscarPokemon();
    });
});


function buscarPokemon() {
    const input = document.getElementById("pokemon");
    const respuesta = document.getElementById("Respuesta");
    const pokemonData = document.getElementById("PokemonData");

    procesando();

    if (input.value.trim() === "") {
        respuesta.textContent = "Por favor, introduce el nombre o número del Pokémon.";
        pokemonData.innerHTML = "";
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${input.value.trim()}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return response.json();
        })
        .then(data => {
            respuesta.textContent = `Pokémon encontrado: ${data.name}`;
            pokemonData.innerHTML = `
                <h2>${data.name}</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <p>Número: ${data.id}</p>
                <p>Tipos: ${data.types.map(t => t.type.name).join(", ")}</p>
                <p>Habilidades: ${data.abilities.map(a => a.ability.name).join(", ")}</p>
                <p>Estadísticas:</p>
                <ul>
                    ${data.stats.map(s => `<li>${s.stat.name}: ${s.base_stat}</li>`).join("")}
                </ul>
            `;
        })
        .catch(error => {
            respuesta.textContent = "Error al buscar el Pokémon: " + error.message;
            pokemonData.innerHTML = "";
        });
}

async function procesando() {
    const respuesta = document.getElementById("Respuesta");
    respuesta.textContent = "Procesando...";
    await new Promise(resolve => setTimeout(resolve, 1000));
}
