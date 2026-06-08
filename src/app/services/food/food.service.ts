import { Injectable } from '@angular/core';
import { Foods } from 'src/app/shared/Models/food';
import { Tag } from 'src/app/shared/Models/tag';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() { }

  getAll():Foods[]{
    return [
      {
    id: 1,
    name: 'Margherita Pizza',
    price: 299,
    favouret: true,
    star: 2,
    tags: ['Fast Food', 'Pizza', 'Italian'],
    imageUrl: 'assets/images/food-1.jfif',
    coockTime: '20-25 min',
    origins: ['Italy']
  },
  {
    id: 2,
    name: 'Chicken Biryani',
    price: 249,
    favouret: true,
    star: 4,
    tags: ['Rice', 'Indian', 'Spicy', 'Lunch'],
    imageUrl: 'assets/images/food-2.jfif',
    coockTime: '35-40 min',
    origins: ['India']
  },
  {
    id: 3,
    name: 'Veg Burger',
    price: 149,
    favouret: false,
    star: 4,
    tags: ['Burger', 'Fast Food'],
    imageUrl: 'assets/images/food-3.jfif',
    coockTime: '15-20 min',
    origins: ['USA']
  },
  {
    id: 4,
    name: 'Pasta Alfredo',
    price: 219,
    favouret: true,
    star: 4,
    tags: ['Pasta', 'Italian','Fast Food'],
    imageUrl: 'assets/images/food-4.jfif',
    coockTime: '25-30 min',
    origins: ['Italy']
  },
  {
    id: 5,
    name: 'Sushi Roll',
    price: 399,
    favouret: false,
    star: 4,
    tags: ['Japanese', 'Seafood'],
    imageUrl: 'assets/images/food-5.jfif',
    coockTime: '30-35 min',
    origins: ['Japan']
  },
  {
    id: 6,
    name: 'Paneer Tikka',
    price: 199,
    favouret: true,
    star: 4,
    tags: ['Indian', 'Starter', 'Vegetarian','Fast Food'],
    imageUrl: 'assets/images/food-6.jfif',
    coockTime: '20-25 min',
    origins: ['India']
  },
  {
    id: 7,
    name: 'Tacos',
    price: 179,
    favouret: false,
    star: 4,
    tags: ['Mexican', 'Street Food'],
    imageUrl: 'assets/images/food-7.jfif',
    coockTime: '15-20 min',
    origins: ['Mexico']
  },
  {
    id: 8,
    name: 'Chocolate Cake',
    price: 129,
    favouret: true,
    star: 3,
    tags: ['Dessert', 'Cake', 'Sweet'],
    imageUrl: 'assets/images/food-8.jfif',
    coockTime: '40-45 min',
    origins: ['France']
  }
    ]

  }

  getAllFoodByTag(tag:string):Foods[]{
    if(tag=='All')
      return this.getAll()
    else
      return this.getAll().filter(food=>food.tags?.includes(tag));
  }

  getFoodById(id:number):Foods{
    return this.getAll().find(food=>food.id==id)!;
  }

  getAllTags():Tag[]{
    return [
      {name:'All',count:8},
      {name:'Fast Food',count:4},
      {name:'Pizza',count:3},
      {name:'Lunch',count:1},
      {name:'Cake',count:2},
      {name:'Hamburger',count:0},
      {name:'Fry',count:5},
      {name:'soup',count:6},
    ]
  }

  getStartsArray(food:Foods):number[]{
  console.log(food)
   return Array(food.star).fill(0)
 }
}
