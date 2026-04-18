import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../services.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {

  products: Product[] = [];
  filtered: Product[] = [];
  searchText: string = '';

  constructor(private service: ProductService) {}

  ngOnInit(): void {
  this.service.loadProducts();

  this.service.products$.subscribe(data => {
    this.products = data;
    this.filtered = data;
  });
}

  search() {
  const value = this.searchText.trim().toLowerCase();

  if (!value) {
    this.filtered = this.products;
    return;
  }

  this.filtered = this.products.filter(p =>
    p.pname.toLowerCase().includes(value)
  );
}
}