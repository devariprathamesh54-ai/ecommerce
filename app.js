const productContainer = document.getElementById("products");
const search = document.getElementById("search");

const cartItems = document.getElementById("cartItems");
const count = document.getElementById("count");
const total = document.getElementById("total");

let cart = [];

function displayProducts(list){

productContainer.innerHTML="";

list.forEach(product=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${product.image}">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

`;

productContainer.appendChild(card);

});

}

displayProducts(products);

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

const filtered=products.filter(product=>

product.name.toLowerCase().includes(value)

);

displayProducts(filtered);

});

function addToCart(id){

const item=products.find(product=>

product.id===id

);

cart.push(item);

updateCart();

}

function updateCart(){

count.textContent=cart.length;

cartItems.innerHTML="";

if(cart.length===0){

cartItems.innerHTML="Empty Cart";

total.textContent=0;

return;

}

let sum=0;

cart.forEach(item=>{

sum+=item.price;

const div=document.createElement("div");

div.className="cartItem";

div.innerHTML=`

<span>

${item.name}

</span>

<span>

₹${item.price}

</span>

`;

cartItems.appendChild(div);

});

total.textContent=sum;

}