import {formatCurrency} from '../../utils/money.js';

describe("test suite : formatCurrency",  () => {
    it("Converts cents into dollars", () => {
        expect(formatCurrency(2095)).toEqual("20.95");
    });
    it("Works with zeroes", () => {
        expect(formatCurrency(0)).toEqual("0.00");
    });
    it("works with upper rounding values", () => {
        expect(formatCurrency(2000.9)).toEqual("20.01");
    });
    it("Works with lower rounding vales", () => {
        expect(formatCurrency(2000.1)).toEqual("20.00");
    });
});

// the above code is simmilar to 
// console.log("test suite : formatCurrency"); // statement to test suite --> describe() in jasmine
// console.log("Converts cents into dollars")  //  statement for test case  --> it() in jasmine  
// if(formatCurrency(2095) === '20.95'){  // statements for is-else -->  expect().toEqual()  in jasmine
//     console.log("Passed");
// }else{
//     console.log("Failed");
// }