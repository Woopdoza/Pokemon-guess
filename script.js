let currentName = "";
let score = 0;
let streak = 0;
let guessed = false;
let currentTypes = "";
let hintCount = 0;
async function newPokemon() {
    const range = document.getElementById("gen").value.split("-");
    const min = Number(range[0]);
    const max = Number(range[1]);
    const id = Math.floor(Math.random() * (max - min + 1)) + min;
    const responce = await
fetch("https://pokeapi.co/api/v2/pokemon/" + id);
    const data = await responce.json();
    currentName = data.name;
    currentTypes = data.types.map(function (t) {return t.type.name;}).join(" / ");
    hintCount = 0;
    document.getElementById("hint").textContent = "";
    guessed = false;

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
    if(guessed) return;
    guessed = true;
    const guess = document.getElementById("guess").value;

    if(clean(guess) === clean(currentName)){
        score = score + 1;
        streak = streak + 1;
        document.getElementById("result").textContent = "Correct!!🎉";
    }
    else{
        streak = 0;
        document.getElementById("result").textContent = "Nope! It was " + currentName;
    }
    document.getElementById("score").textContent = score;
    document.getElementById("streak").textContent = streak;
    document.getElementById("poke-img").classList.remove("hidden");
}
function showHint(){
    hintCount = hintCount + 1;
    let text = ""

    if(hintCount >= 1) text = text + "Type: " + currentTypes;
    if(hintCount >= 2) text = text + " | Starts with: " + 
    currentName[0].toLocaleUpperCase();
    if(hintCount >= 3) text = text + " | Letters: " + currentName.length;

    document.getElementById("hint").textContent = text;
}
document.getElementById("guess-btn").addEventListener("click", checkGuess);
document.getElementById("next-btn").addEventListener("click", newPokemon);
document.getElementById("hint-btn").addEventListener("click", showHint);
document.getElementById("guess").addEventListener("keydown", 
    function(event){
        if(event.key === "Enter"){
            checkGuess();
        }
    }
);
document.getElementById("gen").addEventListener("change", newPokemon);

newPokemon();