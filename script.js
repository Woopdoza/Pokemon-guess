let currentName = "";

async function newPokemon() {
    const id = Math.floor(Math.random() * 1025) + 1

    const responce = await
fetch("https://pokeapi.co/api/v2/pokemon/" + id);
    const data = await responce.json();
    currentName = data.name;

    document.getElementById("dex-number").textContent = id;
    document.getElementById("poke-img").src = data.sprites.front_default;
    document.getElementById("poke-img").classList.add("hidden");
    document.getElementById("result").textContent = "";
    document.getElementById("guess").value = "";
}

function clean(text){
    return text.toLowerCase().replace(/[^a-z]/g, "");
}
function checkGuess(){
    const guess = document.getElementById("guess").value;

    if(clean(guess) === clean(currentName)){
        document.getElementById("result").textContent = "Correct!!🎉";
    }
    else{
        document.getElementById("result").textContent = "Nope! It was " + currentName;
    }
    document.getElementById("poke-img").classList.remove("hidden");
}
document.getElementById("guess-btn").addEventListener("click", checkGuess);
document.getElementById("next-btn").addEventListener("click", newPokemon);
document.getElementById("guess").addEventListener("keydown", 
    function(event){
        if(event.key === "Enter"){
            checkGuess();
        }
    }
);

newPokemon();