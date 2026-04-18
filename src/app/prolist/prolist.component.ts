import { Component } from '@angular/core';
import { Product, ProductService } from '../services.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prolist',
  standalone: true,
  imports: [CommonModule,RouterLink,FormsModule
  ],
  templateUrl: './prolist.component.html',
  styleUrl: './prolist.component.css'
})
export class ProlistComponent {products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit(): void {
  this.service.products$.subscribe(data => {
    this.products = data;
  });
}

delete(pid: number) {
  this.service.deleteProduct(pid);
}
}
