/*====================================
        PRODUCT THUMBNAIL
====================================*/

function changeImage(image) {
  document.getElementById("mainProductImage").src = image.src;
}
/*====================================
        PRODUCT QUANTITY
====================================*/

function increaseQty() {
  let qty = document.getElementById("qty");

  qty.value = parseInt(qty.value) + 1;
}

function decreaseQty() {
  let qty = document.getElementById("qty");

  if (parseInt(qty.value) > 1) {
    qty.value = parseInt(qty.value) - 1;
  }
}

/*==========================================
            SEARCH PRODUCT
==========================================*/

function searchProduct() {
  let keyword = document.getElementById("searchInput").value.toLowerCase();

  if (keyword == "tas" || keyword == "bag" || keyword == "beach bag") {
    window.location.href = "shop.html";
  } else {
    alert("Produk tidak ditemukan");
  }
}
/*==========================================
            CART
==========================================*/

let cart = 0;

function addToCart() {
  cart++;

  document.getElementById("cart-count").innerText = cart;

  alert("Produk berhasil ditambahkan ke keranjang.");
}
