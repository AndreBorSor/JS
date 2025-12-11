const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know'];

const unique = [];
for (let i = 0; i < arr.length; i++) {
  if (unique.indexOf(arr[i]) === 0 || unique.indexOf(arr[i]) === -1) {
    unique.push(arr[i]);
  }
}
console.log(unique);
