const studens = ["firstStas", "secondStas", "oleksii", "Egor", "Yaroslav"]
let a = ""
// for(let i = 0; i < studens.length; i++){
//     console.log()
// }
for (let i = 0; i < studens.length; i++) {
  a = a + studens[i];
  if (i !== studens.length - 1) {
    a += ", ";
  }
}
console.log(a)
const string = [1, 3, 4, 21, 5]
console.log(string.join(", "))