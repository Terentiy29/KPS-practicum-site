const products = [
  { id: "alpha", name: "Камера Alpha", price: 39990, category: "beginner" },
  { id: "sky", name: "Камера Sky", price: 45990, category: "travel" },
  { id: "night", name: "Камера Night", price: 62990, category: "pro" }
];

let cart = [];
const CART_STORAGE_KEY = "photomir_cart";

const productCards = document.querySelectorAll(".product-card");
const addButtons = document.querySelectorAll(".add-to-cart");
const categoryFilter = document.querySelector("#category-filter");
const cartItemsElement = document.querySelector("#cart-items");
const totalElement = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");
const payCartButton = document.querySelector("#pay-cart");

const saveCartToStorage = () => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (!savedCart) {
    return;
  }

  try {
    const parsedCart = JSON.parse(savedCart);
    cart = Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    cart = [];
  }
};

const calculateTotal = () => {
  let total = 0;
  cart.forEach((item) => {
    total += item.price;
  });
  return total;
};

const removeFromCartByIndex = (index) => {
  cart = cart.filter((_, itemIndex) => itemIndex !== index);
  saveCartToStorage();
  renderCart();
};

const renderCart = () => {
  cartItemsElement.innerHTML = "";

  cart.forEach((item, index) => {
    const listItem = document.createElement("li");
    listItem.textContent = `${item.name} - ${item.price} руб.`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.textContent = "Удалить";
    removeButton.addEventListener("click", () => removeFromCartByIndex(index));

    listItem.appendChild(removeButton);
    cartItemsElement.appendChild(listItem);
  });

  totalElement.textContent = `Итого: ${calculateTotal()} руб.`;
};

const addToCart = (productId) => {
  const selectedProduct = products.find((product) => product.id === productId);
  if (!selectedProduct) {
    return;
  }
  cart.push(selectedProduct);
  saveCartToStorage();
  renderCart();
};

const applyFilter = (category) => {
  productCards.forEach((card) => {
    const cardCategory = card.dataset.category;
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
};

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.id);
  });
});

categoryFilter.addEventListener("change", () => {
  applyFilter(categoryFilter.value);
});

clearCartButton.addEventListener("click", () => {
  cart = [];
  saveCartToStorage();
  renderCart();
});

payCartButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Корзина пуста");
    return;
  }

  alert("Покупка прошла успешно!");
  cart = [];
  saveCartToStorage();
  renderCart();
});

loadCartFromStorage();
renderCart();
