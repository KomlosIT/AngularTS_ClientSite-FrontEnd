import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../service/category.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent implements OnInit {
  categories: any;
  constructor(private categoryservice: CategoryService) {}
  ngOnInit(): void {
    this.categoryservice.getAllcategory(this.categories).subscribe((res) => {
      this.categories = res;
      console.log(this.categories);
    });
    // this.addcategory();
  }
  // addcategory() {
  //   if (this.categories.addcategory) {
  //     this.categoryservice
  //       .getAllcategory(this.categoryservice.addcategory)
  //       .subscribe(() => {
  //         this.addcategory();
  //         this.addcategory = new this.categories();
  //       });
  //   } else {
  //     this.categoryservice.addcategory(this.addcategory).subscribe(() => {
  //       this.addcategory();
  //       this.addcategory = new this.categories();
  //     });
  //   }
  // }
}
