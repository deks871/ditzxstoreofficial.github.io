let harga = 0;
let produk = "";
let selectedCard = null;

function pilih(card,h,n){

harga = h;
produk = n;

document.getElementById("produk").innerText = n;
document.getElementById("harga").innerText = h;

if(selectedCard){
selectedCard.classList.remove("selected");
}

card.classList.add("selected");
selectedCard = card;

}

function checkout(){

let id = document.getElementById("userid").value;
let server = document.getElementById("server").value;
let pay = document.getElementById("pay").value;

if(id === ""){
alert("Masukkan User ID");
return;
}

if(produk === ""){
alert("Pilih diamond dulu");
return;
}

let teks =
"User: " + id + " (" + server + ")\n" +
"Produk: " + produk + "\n" +
"Pembayaran: " + pay + "\n" +
"Total: Rp " + harga;

document.getElementById("invoice").innerText = teks;

document.getElementById("popup").style.display = "block";

}

function tutup(){
document.getElementById("popup").style.display = "none";
}