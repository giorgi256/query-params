import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Product, ProductResponse } from '../models';

@Service()
export class Services {

  public http = inject(HttpClient);

  public products = signal<Product[]>([]);
  public hasMore = signal(false);

  getProducts(take: number, page: number) {

    const params = new HttpParams()
      .set('Take', take)
      .set('Page', page);

    this.http
      .get<ProductResponse>(
        'https://restaurantapi.stepacademy.ge/api/products',
        { params }
      )
      .subscribe(res => {

        this.products.set(res.data.products);
        this.hasMore.set(res.data.hasMore);

      });

  }

  getProductById(id: number) {

    return this.http.get<{ data: Product }>(
      `https://restaurantapi.stepacademy.ge/api/products/${id}`
    );

  }

}
