
let bookName = prompt("Nhập tên sách: ");
let name = prompt("Nhập tên người mượn: : ");
let rateFavorite = +prompt("Mức độ yêu thích(1-5): ");

if (rateFavorite <= 2) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
} else if (rateFavorite == 3) {
    console.log("Sách này khá ổn, có thể mượn");
}else if (rateFavorite >= 4 && rateFavorite <= 5){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
}else{
    console.log("Mức độ yêu thích không hợp lệ");
}