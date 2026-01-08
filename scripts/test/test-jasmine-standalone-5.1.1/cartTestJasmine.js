import { cart, addToCart } from '../../../data/cart.js';

// clearing localStorage before continuing in the console

// or use mocks by using spyOn() function of Jasmine
describe("test suite : addToCart" , () => {
    it("adding first product only should return 1 length", () => {
        addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(cart.length).toEqual(1);
    });
});