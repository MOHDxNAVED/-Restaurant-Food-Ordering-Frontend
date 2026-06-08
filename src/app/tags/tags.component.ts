import { Component, Input, OnInit } from '@angular/core';
import { Tag } from '../shared/Models/tag';
import { FoodService } from '../services/food/food.service';

@Component({
  selector: 'app-tags',
  templateUrl: './tags.component.html',
  styleUrls: ['./tags.component.css']
})
export class TagsComponent implements OnInit {

  @Input()
  foodpagesTags?:string[];

  tags?:Tag[]=[]

  constructor(private foodService:FoodService) { }

  ngOnInit(): void {
    if(!this.foodpagesTags)
    this.tags=this.foodService.getAllTags()
  }

}
