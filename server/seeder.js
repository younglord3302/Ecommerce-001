const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

// Sample products data
const products = [
  {
    name: 'Premium Running Sneakers',
    description: 'High-performance running shoes with advanced cushioning technology and breathable mesh upper.',
    price: 129.99,
    originalPrice: 159.99,
    category: 'Footwear',
    brand: 'Nike',
    stock: 25,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&w=400',
        alt: 'Premium Running Sneakers'
      }
    ],
    isActive: true,
    isFeatured: true,
    tags: ['running', 'sports', 'comfortable'],
    rating: 4.5,
    reviewCount: 23
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life.',
    price: 249.99,
    category: 'Electronics',
    brand: 'Fitbit',
    stock: 15,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
        alt: 'Smart Fitness Watch'
      }
    ],
    isActive: true,
    isFeatured: true,
    tags: ['fitness', 'smartwatch', 'health'],
    rating: 4.7,
    reviewCount: 45
  },
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    price: 199.99,
    category: 'Electronics',
    brand: 'Sony',
    stock: 20,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
        alt: 'Wireless Headphones'
      }
    ],
    isActive: true,
    isFeatured: true,
    tags: ['audio', 'wireless', 'noise-cancelling'],
    rating: 4.6,
    reviewCount: 78
  },
  {
    name: 'Urban Travel Backpack',
    description: 'Durable travel backpack with laptop compartment, USB charging port, and water-resistant material.',
    price: 89.99,
    originalPrice: 109.99,
    category: 'Accessories',
    brand: 'Patagonia',
    stock: 30,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=400',
        alt: 'Urban Travel Backpack'
      }
    ],
    isActive: true,
    isFeatured: true,
    tags: ['travel', 'backpack', 'laptop'],
    rating: 4.4,
    reviewCount: 32
  },
  {
    name: 'Designer Summer Dress',
    description: 'Elegant floral print summer dress made from sustainable cotton fabric.',
    price: 79.99,
    category: 'Clothing',
    brand: 'Zara',
    stock: 18,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
        alt: 'Summer Dress'
      }
    ],
    isActive: true,
    isFeatured: false,
    tags: ['dress', 'summer', 'floral'],
    rating: 4.3,
    reviewCount: 15
  }
];

// Sample admin user
const adminUser = {
  name: 'Admin User',
  email: 'admin@example.com',
  password: 'admin123',
  role: 'admin'
};

// Connect to database
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern-ecommerce');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Import data
const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany({ email: adminUser.email });

    // Create admin user
    const user = await User.create(adminUser);
    console.log('Admin user created:', user.name);

    // Create products
    await Product.create(products);
    console.log('Products imported successfully');
    console.log('Data import completed!');

    process.exit();
  } catch (error) {
    console.error('Import data error:', error);
    process.exit(1);
  }
};

// Delete data
const destroyData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await User.deleteMany({ email: adminUser.email });

    console.log('Data destroyed!');
    process.exit();
  } catch (error) {
    console.error('Destroy data error:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
