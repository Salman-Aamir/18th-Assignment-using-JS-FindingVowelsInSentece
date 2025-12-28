let input = prompt("Enter a sentence or word:");

let text = input.toLowerCase();

let vowels = "aeiou";
let foundVowels = [];
let count = 0;

for (let char of text) {
  if (vowels.includes(char)) {
    count++;
    foundVowels.push(char);
  }
}
alert(
  "Number of vowels: " + count )

alert("Vowels found: " + foundVowels.join(", "))