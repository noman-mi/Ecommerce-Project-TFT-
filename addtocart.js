function showCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cartItems");
  container.innerHTML = "";
  if (cart.length === 0) {
    container.innerHTML = "<p>No items in cart.</p>";
  } else {
    cart.forEach((item, index) => {
      container.innerHTML += `
            <div style="display: flex;justify-content: center;width:20%; align-items: center;flex-direction: column;border:1px solid black; margin:10px; padding:30px;">
              <img src="${item.image}" style="width:150px;height:130px"><br>
              <strong>${item.title}</strong><br>
              <span>${item.price}</span><br>
              <button style="padding: 10px;background-color: lightgreen;color: white;font-weight: bolder;" onclick="removeFromCart(${index})">Remove it</button>
            </div>
          `;
    });
  }
}

function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(id, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}
showCart();
