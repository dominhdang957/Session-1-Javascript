let nameBook = prompt("    Nhập tên sách    ")
let bookName = nameBook.trim().toUpperCase()

let auThor = prompt ("   Nhập Tên Tác giả    ")
let thorAu = auThor .trim().toUpperCase()
let author = thorAu .slice(0,3)

let yearPublic = prompt (" Nhập Năm Xuất Bản    ")
let publicYear = yearPublic .trim() .toUpperCase()

let costBook = prompt ( " Nhập Giá tiền cuốn sách  " )


let numberinput = prompt (" Nhập số lượng nhập kho   ")

let randomNumber =Math.floor( Math.random() * 100 +1) 
let bookID = `${author}${publicYear}${randomNumber}`
let shield = Math.ceil(Math.random()*10)




const yearNow = 2026 
let yearbook = yearNow -  publicYear

let result = costBook * numberinput

console.log ("-----Phiếu Nhập Kho------")
console.log("Mã Sách" + bookID)
console.log  ("Tên Sách" +bookName)
console.log (`Tên tác giả: ${thorAu}`)
console.log(`Năm Xuất Bản: ${publicYear}`)
console.log (`Tuổi Sách: ${yearbook}`)
console.log(`Tổng Giá Trị:  ${result .toLocaleString()+ "VND"}  `)
console.log(`Kệ Sách đựng: ${shield}`)