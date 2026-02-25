let products = [
  {name:"Laptop", price:50000},
  {name:"Shoes", price:2000},
  {name:"Phone", price:30000},
  {name:"Watch", price:5000}
];

function displayProducts(){
  let container = document.getElementById("productContainer");
  container.innerHTML = "";

  products.forEach(product=>{
    container.innerHTML += `
      <p>${product.name} - ₹${product.price}</p>
    `;
  });
}

function sortProducts(){
  let value = document.getElementById("sortSelect").value;

  if(value === "low"){
    products.sort((a,b)=>a.price - b.price);
  } else if(value === "high"){
    products.sort((a,b)=>b.price - a.price);
  }

  displayProducts();
}

displayProducts();