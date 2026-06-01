function showDetail(element) {
    let image = element.querySelector("img").src;
    let name = element.querySelector("h3").textContent;
    let price = element.querySelector("h2").textContent;
    let color = element.querySelector("p").textContent;

    localStorage.setItem("productImage", image);
    localStorage.setItem("productName", name);
    localStorage.setItem("productPrice", price);
    localStorage.setItem("productColor", color);

    window.location.href = "detailph.html";
}

function addcart(){

  let product = {
    image: image,
    name: name,
    price: price,
    color: color
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart!");
}