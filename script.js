let currentName = "";

async function getPokemon() {
    const id = Math.floor(Math.random() * 1025) + 1

    const responce = await
fetch("https://pokeapi.co/api/v2/pokemon/" + id);
    const data = await responce.json();

    document.getElementById("poke-name").textContent = data.name;
    document.getElementById("poke-img").src = data.sprites.front_default;
    document.getElementById("poke-img").classList.add("hidden");
    document.getElementById("result").textContent = "";
    document.getElementById("guess").value = "";
}

document.getElementById("roll").addEventListener("click", getPokemon);