import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})

export class ProductService {

  private products: Product[] = [];

  constructor() {
    this.initialiseProducts();
  }

  initialiseProducts() {

 
    this.products.push(
    
     new Product(1,7000,"Iphone 16 Pro Max","/IPHONE16.jpg","Smartphone","Apple iPhone 16 Pro Max (256GB) - Silver. 6.7-inch Super Retina XDR display with ProMotion for a faster, more responsive feel. A17 Pro chip for unparalleled performance and efficiency. Advanced triple-camera system with improved low-light performance and cinematic mode.",9),
   
     new Product(2,10000,"Macbook Pro 16 Pouce","/MAC.jpg","Pc","Apple 2021 MacBook Pro with M1 Max Chip, 16-inch, 64GB RAM, 1TB SSD, Space Gray (Renewed) - Powerful performance with M1 Max chip, Stunning 16-inch Retina display, Extensive connectivity with multiple ports.",3),
  
     new Product(3,4000,"Samsung Galaxy Buds 3 Pro","/3PRO.jpg","Accessoire","Samsung Galaxy Buds 3 Pro AI True Wireless Bluetooth Earbuds, Noise Cancelling, Sound Optimization, Redesigned Comfort Fit, Silver [US Version, Amazon Exclusive, 2Yr Warranty] .",8),
   
     new Product(4,7000,"Apple Watch Series 10","/WATCH.jpg","Accessoire","Apple Watch Series 10 [GPS 42mm case] Smartwatch with Jet Black Aluminum Case with Black Sport Band - S/M. Fitness Tracker, ECG App, Always-On Retina Display, Water Resistant",11),
    
     new Product(5,2500,"Tablet Android 14","/TABLETTES.jpg","Tablette","11 inch Tablet Android 14 2000*1200 2K Display Tablets PC, T616 Octa-Core 2.0GHz, 18GB RAM 128GB ROM 1TB Expandable, 5+5+13MP AI Camera, 9000mAh, 5G WiFi, with Keyboard, Case, 4 Speakers - Gray",5),
   
     new Product(6,3000,"Smartphone SAMSUNG Galaxy S24","/S24.jpg","Smartphone","SAMSUNG Galaxy S24 5G, US Version, 256GB, Onyx Black - Unlocked (Renewed)  6.2 Dynamic AMOLED 2X FHD+, 120Hz Adaptive Refresh Rate, 416ppi, 2600nits (Outdoor Peak), 1080x2340px, 4000mAh Battery 256GB, 8GB RAM, No SD Card Slot, Qualcomm SM8650-AC Snapdragon 8 Gen 3 (4nm), Octa-Core, Adreno 750 Rear Camera: 50MP, f/1.8 + 10MP, f/2.4 + 12MP, f/2.2, 30X Space Zoom, Front Camera: 12MP, f/2.2, Android 14, One UI 6.1 .",11),
  
     new Product(7,4500,"Xbox Series X","/XBOX.jpg","Pc","Xbox Series X 2 TB Disc Drive Galaxy Black Special Edition Bundle Includes Special Edition Wireless Controller Experience brighter worlds, vivid imagery, and sharper details with 4K gaming and up to 120 FPS that makes everything feel so real it's unreal Play new games on day one like The Outer Worlds 2, Call of Duty: Black Ops 7, and Grounded 2. Choose from hundreds of high-quality games on console, PC, and cloud with Xbox Game Pass Ultimate.",17),
   
     new Product(8,3200,"Samsung 75", "/TV.jpg","Tv","Samsung 75-Inch Class QLED Q7F Series Samsung Vision AI Smart TV (2025 Model, 75Q7F) Quantum HDR, Object Tracking Sound Lite, Q4 AI Gen1 Processor, 4K upscaling, Gaming Hub, Alexa Built-in POWERS DRAMATICALLY CLEAR COLOR AND SOUND: Enjoy your movies and shows in stunning 4K, regardless of the source resolution. Plus, get the most out of what you're watching with AI-optimized color boosted picture and audio quality, enhanced accordingly to the type of content.",14),

     new Product(9,1200,"Sony WH-1000XM6","/CASQUE.jpg","Accessoire","Sony WH-1000XM6 The Best Noise Canceling Wireless Headphones, HD NC Processor QN3, 12 Microphones, Adaptive NC Optimizer, Mastered by Engineers, Studio-Quality, 30-Hour Battery, Black .",2)
    );
  }

  getAvailableProducts(): Product[] {
    return this.products.filter(p => p.quantity > 0);
  }

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.ProductId === id);
  }

  getProductDetails(productID: number): string | undefined {
    const product = this.getProductById(productID);
    return product ? product.details : undefined;
  }
}
