import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProductService } from '../service/product.service';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { DataTablesModule } from 'angular-datatables';
import { CategoryService } from '../service/category.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTablesModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent implements OnInit {
  dtOptions: any = {};
  dtTrigger = new Subject<any>();

  categories: any;

  productlist: any[] = [];
  productID: any = '';
  categoryID: any = '';
  productName: any = '';
  productDescription: any = '';
  isActive: any = '';
  createby: any = '';
  createDate: any = '';
  updateBy: any = '';
  lastUpdateDate: any = '';

  isproduct: boolean = false;
  isSave: boolean = false;
  isUpdate: boolean = false;
  isDelete: boolean = false;

  constructor(
    private productService: ProductService,
    private CategoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.getproductlist();
    this.getCategory();
  }
  addnew() {
    this.permission('C');
  }

  OnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  getproductlist() {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 10,
      processing: true,
    };
    this.productService.getAllProducts().subscribe(
      (res: any) => {
        this.productlist = res;
        setTimeout(() => {
          this.dtTrigger.next(this.dtOptions);
        }, 100);
      },
      (error) => {
        console.error('Error fetching product list:', error);
      }
    );
  }
  saveDATA() {
    this.permission('C');
    let data = {
      productID: 0,
      categoryID: this.categoryID,
      productName: this.productName,
      productDescription: this.productDescription,
      isActive: this.isActive,
      createBy: 'Rady',
      createDate: new Date().toISOString(),
      updateBy: 'Rady',
      lastUpdateDate: new Date().toISOString(),
    };

    setTimeout(() => {
      this.productService.addProduct(data).subscribe(
        (res: any) => {
          if (res.status === 'Successful') {
            this.getproductlist();
            window.location.reload();
            document.getElementById('btnClose')?.click();
          }
        },
        (error) => {
          console.error('Error occurred:', error);
          alert('Failed to add product. Please check input values.');
        }
      );
    }, 500);
  }
  productbyID(productID: any, CRUD: string) {
    this.permission(CRUD);
    let data = {
      productID: productID,
    };
    setTimeout(() => {
      this.productService.getproductbyID(data).subscribe((res: any) => {
        if (res.status === 'Succeed') {
          this.productID = res.data.productID;
          this.categoryID = res.data.categoryID;
          this.productDescription = res.data.productDescription;
          this.isActive = res.data.isActive;
          this.createDate = res.data.createDate;
          this.createby = res.data.createby;
          this.updateBy = res.data.updateBy;
          this.lastUpdateDate = res.data.lastUpdateDate;
        }
      });
    }, 100);
  }
  permission(CRUD: string) {
    this.productID = '';
    this.categoryID = '';
    this.productDescription = '';
    this.isActive = '';
    this.createDate = '';
    this.createby = '';
    this.updateBy = '';
    this.lastUpdateDate = '';

    this.isSave = false;
    this.isUpdate = false;
    this.isDelete = false;
    this.isproduct = false;

    if (CRUD === 'C') {
      this.isSave = true;
    } else if (CRUD === 'R') {
      this.isproduct = true;
    } else if (CRUD === 'U') {
      this.isproduct = true;
      this.isUpdate = true;
    } else if (CRUD === 'D') {
      this.isproduct = true;
      this.isDelete = true;
    }
  }
  // UpdateDATA() {
  //   this.permission('U');
  //   let data = {
  //     productID: this.productID,
  //     categoryID: this.categoryID,
  //     productName: this.productName,
  //     productDescription: this.productDescription,
  //     isActive: this.isActive,
  //     createBy: 'Rady',
  //     createDate: new Date().toISOString(),
  //     updateBy: 'Rady',
  //     lastUpdateDate: new Date().toISOString(),
  //   };

  //   setTimeout(() => {
  //     this.productService.updateProduct(data).subscribe(
  //       (res: any) => {
  //         if (res.status === 'Successful') {
  //           this.getproductlist();
  //           window.location.reload();
  //           document.getElementById('btnClose')?.click();
  //         }
  //       },
  //       (error) => {
  //         console.error('Error occurred:', error);
  //         alert('Failed to add product. Please check input values.');
  //       }
  //     );
  //   }, 500);
  // }
  UpdateDATA() {
    console.log('Updating product with data:', {
      productID: this.productID,
      categoryID: this.categoryID,
      productName: this.productName,
      productDescription: this.productDescription,
      isActive: this.isActive,
    });

    // Check for missing required fields
    if (!this.productID || !this.categoryID || !this.productName) {
      alert('Please fill in all required fields.');
      return;
    }

    const data = {
      productID: this.productID,
      categoryID: this.categoryID,
      productName: this.productName,
      productDescription: this.productDescription,
      isActive: this.isActive,
      createBy: 'Rady',
      createDate: new Date().toISOString(),
      updateBy: 'Rady',
      lastUpdateDate: new Date().toISOString(),
    };

    this.productService.updateProduct(data).subscribe(
      (res: any) => {
        console.log('API Response:', res);
        if (res.status === 'Successful') {
          this.getproductlist(); // Refresh the product list
          document.getElementById('btnClose')?.click(); // Close modal (if applicable)
          alert('Product updated successfully!');
        } else {
          alert(res.message || 'Failed to update product.');
        }
      },
      (error) => {
        console.error('Error occurred during update:', error);
        alert('Failed to update product. Please check input values.');
      }
    );
  }
  getCategory() {
    this.CategoryService.getAllcategory(this.categories).subscribe((res) => {
      this.categories = res;
      console.log(this.categories);
    });
  }
}
