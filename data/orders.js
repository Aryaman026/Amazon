export let orders = JSON.parse(localStorage.getItem('orders')) || [];

/**
 * Adds a new order to the beginning of the orders array and saves to localStorage.
 * @param {object} order - The order object to be added.
 */
export function addToOrder(order) {
    orders.unshift(order);
    saveToStorage();
}

/**
 * Saves the current orders array to localStorage.
 */
function saveToStorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
}
