import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  
  constructor(private cartService: CartService) {}

  /* ================= HERO SLIDER ================= */
  slides = [
    {
      image: 'https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg?auto=compress&w=1600',
      title: 'VERSATILE SHIRTS',
      subtitle: 'EXPLORE THE COLLECTION'
    },
    {
      image: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&w=1600',
      title: 'CASUAL WEAR',
      subtitle: 'EVERYDAY COMFORT'
    },
    {
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&w=1600',
      title: 'SUMMER COLLECTION',
      subtitle: 'LIGHT & COOL STYLES'
    },
    {
      image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&w=1600',
      title: 'WINTER WEAR',
      subtitle: 'STAY WARM & STYLISH'
    }
  ];

  currentIndex = 0;
  intervalId: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.next();
    }, 4000);
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goTo(index: number) {
    this.currentIndex = index;
  }

  /* ================= CATEGORIES ================= */
  categories = [
    {
      name: 'Casual Wear',
      image: 'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg'
    },
    {
      name: 'Summer Wear',
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg'
    },
    {
      name: 'Winter Wear',
      image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg'
    },
    {
      name: 'Modern Wear',
      image: 'https://images.pexels.com/photos/769733/pexels-photo-769733.jpeg'
    }
  ];

  /* ================= PRODUCTS ================= */
  latestProducts = [
    {
      id: 1,
      name: 'Oversized T-Shirt',
      price: 799,
      image: 'https://fuaark.com/cdn/shop/files/CPH_29-03_132175S.jpg?v=1744612574&width=580'
    },
    {
      id: 2,
      name: 'Cargo Shorts',
      price: 999,
      image: 'https://littleboxindia.com/cdn/shop/files/3f9c84b6a2842b595f2e8edb0ac0143e.jpg?v=1741074898'
    },
    {
      id: 3,
      name: 'Overshirt',
      price: 1299,
      image: 'https://image.hm.com/assets/hm/42/8c/428c4d097dc2bb839d6548bb798fbd98564dffa8.jpg?imwidth=1260'
    },
    {
      id: 4,
      name: 'Textured Shirt',
      price: 1099,
      image: 'https://thetales.com.au/cdn/shop/files/half_and_half_2.jpg?v=1766538274&width=1200'
    },
    {
      id: 5,
      name: 'Denim Jacket',
      price: 1999,
      image: 'https://image.hm.com/assets/hm/a8/74/a874dd60d04b4b7c924cdd6bdeea67a6267a1461.jpg?imwidth=2160'
    },
    {
      id:6,
      name:'Coated racer jacket',
      price:5999,
      image:'https://image.hm.com/assets/hm/7d/8c/7d8cabf48581e87c230cd54099d62a1e1dbbc3f2.jpg?imwidth=2160'
    },
    {
      id:7,
      name:'Indo Western',
      price:15000,
      image:'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR7LEb-JJoUXxfZ0W85YWeFOwT8k2D9zoYZBDZfUb3d2sNCPm4G8wwvHbSTZBs2opfdc_qyNStNido5jLKN6RfRGc0HfUyRt13vDsMpyY_VTzxlXjcRav0P_A'
    },
    {
      id:8,
      name:'Straight Fit Mid Rise Light Blue Jeans',
      price:3499,
      image:'https://rukminim2.flixcart.com/image/1280/1280/xif0q/jean/h/p/h/32-stf-pdmj-baggy-ice-1010-podge-original-imahcbvgvpmdqj49.jpeg?q=90'
    }
  ];

  /* ================= ADD TO CART ================= */
  add(product: any) {
    this.cartService.addToCart(product);
    alert('Added to cart 🛒');
  }

}