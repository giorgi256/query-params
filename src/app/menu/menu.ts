import { Component,inject,OnInit } from '@angular/core';
import { Services } from '../servics/services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {

  public productsdata = inject(Services);

  private router = inject(Router);


  loadProducts(): void {

    this.productsdata.getProducts(10, 1);

  }


  openProduct(id: number): void {

    this.router.navigate(
      ['/product'],
      {
        queryParams: {
          id: id
        }
      }
    );

  }


  ngOnInit(): void {

    this.loadProducts();

  }

}

  

