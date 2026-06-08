import { Injectable } from '@angular/core';
import { Cart } from '../shared/Models/Cart';
import { Foods } from '../shared/Models/food';
import { CartItem } from '../shared/Models/cartItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart:Cart=new Cart()

  addToCart(food:Foods):void{
    let cartItem=this.cart.items.find(item=>item.food.id===food.id)
    if(cartItem){
      this.changeQuantity(cartItem.quantity+1,food.id)
      return
    }
    this.cart.items.push(new CartItem(food));
    }


    removeFromCart(foodId:number){
      this.cart.items=this.cart.items.filter(item=>item.food.id!=foodId)
    }

    changeQuantity(quantity:number, foodId:number){
      let cartItem=this.cart.items.find(item=>item.food.id===foodId)
      if(!cartItem)return;
      cartItem.quantity=quantity

    }

    getCart():Cart{
      return this.cart;
    }

  }

 

