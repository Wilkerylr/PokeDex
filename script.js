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
                <div class="pokemon-image-container">
                    <img src="${data.sprites.front_default}" alt="${data.name}">
                    <h2>${data.name}</h2>
                </div>
                <div class="pokemon-info">
                    <p>Número: ${data.id}</p>
                    <p>Tipos: ${data.types.map(t => t.type.name).join(", ")}</p>
                    <p>Habilidades: ${data.abilities.map(a => a.ability.name).join(", ")}</p>
                    <p>Estadísticas:</p>
                    <div class="stats-container">
                        ${data.stats.map(s => {
                            // Traducir nombres de estadísticas a español
                            const statNames = {
                                'hp': 'Vida',
                                'attack': 'Ataque',
                                'defense': 'Defensa',
                                'special-attack': 'Ataque Especial',
                                'special-defense': 'Defensa Especial',
                                'speed': 'Velocidad'
                            };
                            
                            const spanishName = statNames[s.stat.name] || s.stat.name;
                            // Generar nombre de clase en español
                            const classNames = {
                                'hp': 'vida',
                                'attack': 'ataque',
                                'defense': 'defensa',
                                'special-attack': 'ataque-especial',
                                'special-defense': 'defensa-especial',
                                'speed': 'velocidad'
                            };
                            
                            const className = classNames[s.stat.name] || s.stat.name;
                            
                            return `
                                <div class="stat-item">
                                    <div class="stat-label">
                                        <span>${spanishName}</span>
                                        <span>${s.base_stat}</span>
                                    </div>
                                    <div class="stat-bar-container">
                                        <div class="stat-bar stat-${className}" 
                                             style="width: ${Math.min((s.base_stat / 255) * 100, 100)}%" 
                                             data-value="${s.base_stat}">
                                        </div>
                                    </div>
                                </div>
                            `;
                        }).join("")}
                    </div>
                </div>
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
