import { renderOrderSummary  } from './checkout/orderSummary.js'; 
import { renderPaymentSummary } from './checkout/paymentSummary.js';
// import '../data/backend-practice.js';
import { fetchProductFromBackend, loadProduct, loadProductsFromBackend } from '../data/products.js';


//  used promises
// new Promise( (resolve) => {
//     loadProductsFromBackend(resolve);
// }).then( () => {
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// used callbacks
// fetchProductFromBackend( () => {
//     renderOrderSummary();
//     renderPaymentSummary(); 
// })

// used aysnc await
async function checkOutFunction(){
    try{
        // throw "manual error";
        await loadProduct();
    } catch(error){
        console.log("Error");
    }
    renderOrderSummary();
    renderPaymentSummary(); 
}

checkOutFunction();