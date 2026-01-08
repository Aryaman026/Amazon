import { cart, addToCart } from '../data/cart.js';
import { products, loadProduct } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import { isLoggedIn, logout, getUserEmail } from './auth.js';

/**
 * Updates the header to reflect the current authentication status.
 */
function updateHeader() {
  const userEmail = getUserEmail();
  const authContainer = document.querySelector('.js-auth-section');

  if (isLoggedIn() && userEmail) {
    // If the user is logged in, show their email and a sign-out link.
    authContainer.innerHTML = `
      <span class="user-greeting">Hello, ${userEmail}</span>
      <a href="#" class="sign-out-link js-sign-out">Sign Out</a>
    `;
    document.querySelector('.js-sign-out').addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  } else {
    // If the user is not logged in, show the default sign-in link.
    authContainer.innerHTML = `
      <a class="orders-link header-link" href="login.html">
        <span class="returns-text">Hello, sign in</span>
        <span class="orders-text">Account & Lists</span>
      </a>
    `;
  }
}


async function amazonFunction(){
  try {
    await loadProduct();
  } catch(error) {
    console.log(error);
    console.log('error');
  }
  renderProductGrid();
  updateHeader(); // Call this function to update the header on page load.
}
amazonFunction();

function renderProductGrid(){
  let productsHTML = '';

  products.forEach((product) => {
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="images/ratings/rating-${product.rating.stars * 10}.png">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          $${formatCurrency(product.priceCents)}
        </div>

        <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
  });

  document.querySelector('.js-products-grid').innerHTML = productsHTML;

  function updateCartQuantity() {
    let cartQuantity = 0;

    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    document.querySelector('.js-cart-quantity')
      .innerHTML = cartQuantity;
  }
  updateCartQuantity();

  document.querySelectorAll('.js-add-to-cart')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
        const quantity = Number(quantitySelector.value);

        addToCart(productId, quantity);
        updateCartQuantity();

        const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);
        addedMessage.style.opacity = 1;

        setTimeout(() => {
          addedMessage.style.opacity = 0;
        }, 2000);
      });
    });
}
