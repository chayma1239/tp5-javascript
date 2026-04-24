const nombreSecret = Math.floor(Math.random() * 10) + 1;
let tentative = 0;
let trouve = false;
let proposition;
while (!trouve) {
    proposition = parseInt(prompt("Devine le nombre entre 1 et 10 :"));
    tentative++; 
 if (proposition === nombreSecret) {
        trouve = true;
        alert("Bravo ! Tu as trouvé le nombre " + nombreSecret);
        console.log("Score : " + tentative + " tentative(s) nécessaire(s)");
    } else if (proposition < nombreSecret) {
        alert("C'est plus grand ! Essaie encore.");
    } else if (proposition > nombreSecret) {
        alert("C'est plus petit ! Essaie encore.");
    } else {
        alert("Entre un nombre valide stp.");
        tentative--;
}