
let cart=[];
let total=0;

function addToCart(name,price){
cart.push({name,price});
total+=price;
updateCart();
}

function updateCart(){
let list=document.getElementById("cart-items");
list.innerHTML="";
cart.forEach(item=>{
let li=document.createElement("li");
li.textContent=item.name+" - ₹"+item.price;
list.appendChild(li);
});
document.getElementById("total").textContent=total;
}

function toggleCart(){
document.getElementById("cart").classList.toggle("open");
}
