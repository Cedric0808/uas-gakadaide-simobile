import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Cart {
    cartItems: any[] = [];
    quantityPurchased: number[] = [];

    constructor() {
        const storedValue = localStorage.getItem('simobile_cart_' + localStorage.getItem("app_id_toko"));

        const data = storedValue ? JSON.parse(storedValue) : null;

        if (data != null) {
            this.cartItems = data.cartItems;
            this.quantityPurchased = data.quantityPurchased;
        }
    }

    saveCart() {
        if (this.cartItems.length == 0) {
            localStorage.removeItem('simobile_cart_' + localStorage.getItem("app_id_toko"));
        } else {
            const data = {
                cartItems: this.cartItems,
                quantityPurchased: this.quantityPurchased,
            };

            localStorage.setItem('simobile_cart_' + localStorage.getItem("app_id_toko"), JSON.stringify(data));
        }
    }

    addToCart(product: any, quantity: number): boolean {
        if (quantity <= 0 || quantity > product.stock) {
            return false;
        }

        var found: boolean = false;

        for (var i in this.cartItems) {
            if (this.cartItems[i].id == product.id) {
                if (this.quantityPurchased[i] + quantity > product.stock) {
                    return false;
                }

                this.quantityPurchased[i] += quantity;
                found = true;
            }
        }

        if (!found) {
            this.cartItems.push(product);
            this.quantityPurchased.push(quantity);
        }

        this.saveCart();

        return true;
    }

    getTotal(): number {
        var total: number = 0;

        for (var i in this.cartItems) {
            total += this.cartItems[i].sellingPrice * this.quantityPurchased[i];
        }

        return total;
    }

    clearCart() {
        while (this.cartItems.length > 0) {
            this.cartItems.pop()
        }
        while (this.quantityPurchased.length > 0) {
            this.quantityPurchased.pop()
        }
        
        localStorage.removeItem('simobile_cart_' + localStorage.getItem("app_id_toko"));
    }

}
