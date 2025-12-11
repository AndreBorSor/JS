const size = 3;       
const symbols = ["x", "o"]; 
let index = 0;
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    row += symbols[index % 2] + " ";
    index++;
  }
  console.log(row.trim());
}
