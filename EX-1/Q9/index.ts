/**
 * Represents a store product
 */ 
export class Product {
  /**
   * @param {string} name - Product name.
   * @param {number} price - Product price.
   */ 
  constructor(name, price){
    this.name = name;
    this.price = price;
  }

  /**
   * @returns {string} Formatted string.
   */ 
   displayInfo(){
     return {name: this.name, price: this.price}
   }
}



