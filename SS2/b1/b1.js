let nameAuthor = prompt("Nhập tên tác giả:");
let nameBook = prompt("Nhập tên sách:");
let yearBook = prompt("Nhập năm xuất bản:");

if (yearBook == 2026){
    console.log("Đây là sách mới");
}else if(2026 - yearBook <= 5){
    console.log("Sách khá mới");
}else{
    console.log("Sách đã cũ");
}

