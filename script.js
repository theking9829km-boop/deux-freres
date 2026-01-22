let total = 0;

function showSection(id) {
document.querySelectorAll('.products').forEach(sec => {
sec.classList.remove('active');
});
document.getElementById(id).classList.add('active');
updateCart();
}

// TEMPLATE PRODUCT CARD
function productCard(img, name, price) {
return `
<div class="card">
<img src="${img}">
<h3>${name}</h3>
<p class="price">${price} DA</p>
<button class="buy" onclick="addToCart(${price})">Acheter</button>
</div>
`;
}

// إضافة للسلة
function addToCart(price) {
total += price;
updateCart();
}

// تحديث عرض السلة
function updateCart() {
document.getElementById("total").innerText = total;
}

// صور تجريبية (تقدر تبدلها لاحقًا)
let imgMen = "https://i.imgur.com/Z9aQZ0K.png";
let imgWomen = "https://i.imgur.com/3GvwNBf.png";
let imgAcc = "https://i.imgur.com/6JbR8ZX.png";
let imgSale = "https://i.imgur.com/N5uCbDu.png";

// MEN
let men = document.getElementById("men");
for(let i=1;i<=10;i++){
men.innerHTML += productCard(imgMen,"Montre Homme "+i,3000+i*100);
}

// WOMEN
let women = document.getElementById("women");
for(let i=1;i<=10;i++){
women.innerHTML += productCard(imgWomen,"Montre Femme "+i,2800+i*100);
}

// ACCESSORIES
let accessories = document.getElementById("accessories");
for(let i=1;i<=10;i++){
accessories.innerHTML += productCard(imgAcc,"Accessoire "+i,1500+i*50);
}

// SALES
let sale = document.getElementById("sale");
for(let i=1;i<=10;i++){
sale.innerHTML += productCard(imgSale,"Promo "+i,1999);
}