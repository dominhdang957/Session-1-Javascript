let bookName = prompt("Nhập tên sách ")
let idBook = prompt("Nhập số thứ tự của sách")

let validatebookName = bookName .trim().toUpperCase()
let bookId = "LIB" + "-" + validatebookName + "-" + idBook
console.log ("Tên sách "+ bookName)
console.log(bookId)