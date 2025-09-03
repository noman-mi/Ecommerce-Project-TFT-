function showWishlist() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let container = document.getElementById("wishlistItems");
  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML = "<p>No items in wishlist.</p>";
  } else {
    wishlist.forEach((item, index) => {
      container.innerHTML += `
            <div style="display: flex;justify-content: center; align-items: center;width:20%;flex-direction: column;border:1px solid black; margin:10px; padding:10px;height:400px;">
              <img src="${item.image}" style="width:150px;height:130px"><br>
              <strong>${item.title}</strong><br>
              <span>${item.price}</span><br>
              <button style="padding: 10px;background-color:red;color: white;font-weight: bolder;" onclick="removeFromWishlist(${index})">Remove</button>
            </div>
          `;
    });
  }
}

function removeFromWishlist(id) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist.splice(id, 1);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  showWishlist();
}

showWishlist();
