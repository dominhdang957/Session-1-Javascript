const yearNow = 2026
let bookName = prompt("Nhập tên sách")
let yearPublic = prompt("Nhập năm xuất bản")

let yearBook = yearNow -  Number(yearPublic) 

console.log ("Tên sách:" +bookName)
console.log("Năm xuât bản:" +yearPublic)
console.log("Tuổi của sách:"+ yearBook + "Năm")