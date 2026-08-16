import { ChangeDetectorRef,Component,inject,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models';
import { Services } from '../servics/services';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  private route = inject(ActivatedRoute);

  private productsService = inject(Services);

  private cdr = inject(ChangeDetectorRef);

  public product: Product | null = null;


  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const id = Number(
        params.get('id')
      );

      console.log('PRODUCT ID:', id);


      if (!id) {
        return;
      }


      this.product = null;


      this.productsService
        .getProductById(id)
        .subscribe(res => {

          console.log('PRODUCT:', res.data);

          this.product = res.data;

          this.cdr.detectChanges();

        });

    });

  }

}
