let quantityBook = +prompt("Nhập số lượng sách: ");

if (0 < quantityBook && quantityBook < 10) {
    console.log("Thư viện có ít sách");
} else if (quantityBook >= 10 && quantityBook <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else if (quantityBook > 20) {
    console.log("Thư viện có nhiều sách");
}