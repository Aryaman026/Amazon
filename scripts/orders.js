import { orders } from '../data/orders.js';
import { getProduct, loadProduct } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

/**
 * Asynchronously loads product data and then renders the orders
 * onto the page.
 */
async function loadOrdersPage() {
  // Wait for product data to be fetched before rendering.
  await loadProduct();

  let ordersHTML = '';

  // Iterate through each order to generate its HTML structure.
  orders.forEach((order) => {
    const orderTimeString = dayjs(order.orderTime).format('MMMM D');

    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderTimeString}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>
          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>
        <div class="order-details-grid">
    `;

    // Iterate through each product in the order.
    order.products.forEach((productDetails) => {
      const product = getProduct(productDetails.productId);
      const deliveryDateString = dayjs(productDetails.estimatedDeliveryTime).format('MMMM D');

      ordersHTML += `
        <div class="product-image-container">
          <img src="${product.image}">
        </div>
        <div class="product-details">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${deliveryDateString}
          </div>
          <div class="product-quantity">
            Quantity: ${productDetails.quantity}
          </div>
          <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>
        <div class="product-actions">
          <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      `;
    });

    ordersHTML += `
        </div>
      </div>
    `;
  });

  // Add the generated HTML to the page.
  document.querySelector('.js-orders-grid').innerHTML = ordersHTML;
}

loadOrdersPage();
