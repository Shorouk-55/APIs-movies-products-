import { Component, inject, OnInit } from '@angular/core';
import { Sproducts } from '../../services/sproducts';
import { Iproduct } from '../../interfaces/iproduct';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private readonly sproducts = inject(Sproducts);
  ngOnInit(): void {
    this.getProductsData();
  }
  allproducts: Iproduct[] = [];
  getProductsData() {
    this.sproducts.getProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.allproducts = res;
      },
      error: (err) => console.error(err),
    });
  }
}
