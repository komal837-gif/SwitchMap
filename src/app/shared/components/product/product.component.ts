import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { Iproducts } from '../../models/product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
searchValue:FormControl = new FormControl(null)
product:Iproducts[] = []
  constructor(private productService:ProductService) { }

  ngOnInit(): void {
    this.getSerchedProduct()
  }

  getSerchedProduct(){
    this.searchValue.valueChanges
          .pipe(
            debounceTime(500),
            distinctUntilChanged(),
            switchMap(val=>{
              return this.productService.fetchSeachProduct(val)
            })
          ).subscribe({
            next:data=>{
              console.log(data);
              this.product = data.products
            },
            error:err=>{
              console.log(err)
            }
          })
  }

}
