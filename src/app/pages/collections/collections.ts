import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-collections',
  imports: [CommonModule],
  templateUrl: './collections.html',
  styleUrl: './collections.css',
})
export class Collections {
  collections = [
    {
      name: 'Summer Collection',
      category: 'tshirts',
      image: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg'
    },
    {
      name: 'Winter Drop',
      category: 'hoodies',
      image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg'
    },
    {
      name: 'Streetwear',
      category: 'joggers',
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg'
    },
    {
      name: 'Denim Style',
      category: 'jeans',
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg'
    }
  ];

  constructor(private router: Router) {}

  openCollection(col: any) {
    this.router.navigate(['/men', col.category]);
  }
}
