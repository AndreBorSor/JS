let word = prompt("Введите слово или фразу:");

let cleaned = word
  .toLowerCase()
  .replaceAll(" ", "")        
  .replaceAll(",", "")        
  .replaceAll(".", "");      
let reversed = cleaned.split("").reverse().join("");
if (cleaned === reversed) {
  console.log(`Слово "${word}" является палиндромом`);
} else {
 console.log(`Слово "${word}" не является палиндромом`);
}
