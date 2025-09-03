const cards = document.querySelectorAll("section#mainSec > div");

cards.forEach((card, index) => {
  const title = card.querySelector("h1").innerText;
  const price = card.querySelector("p").innerText;
  const image = card.querySelector("img").src;

  card.querySelector("#addToCart").addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!cart.some((item) => item.id === index)) {
      cart.push({ id: index, title, price, image });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(title + " added to Cart!");
    } else {
      alert("Already in Cart!");
    }
  });

  card.querySelector("#addToWishlist").addEventListener("click", () => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (!wishlist.some((item) => item.id === index)) {
      wishlist.push({ id: index, title, price, image });
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert(title + " added to Wishlist!");
    } else {
      alert("Already in Wishlist!");
    }
  });
});
