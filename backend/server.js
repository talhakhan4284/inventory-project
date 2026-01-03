// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import routes
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const supplierRoutes = require('./routes/supplierRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Add user role to headers middleware
app.use((req, res, next) => {
  if (!req.headers['x-user-role']) {
    req.headers['x-user-role'] = 'Admin';
  }
  next();
});

// Database connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB Atlas');
  seedInitialData();
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

// Seed initial data function
const seedInitialData = async () => {
  try {
    const Product = require('./models/Product');
    const Category = require('./models/Category');
    const Supplier = require('./models/Supplier');

    const productCount = await Product.countDocuments();
    const categoryCount = await Category.countDocuments();
    const supplierCount = await Supplier.countDocuments();

    if (productCount === 0 && categoryCount === 0 && supplierCount === 0) {
      console.log('🌱 Seeding initial data...');

      // Categories
      await Category.insertMany([
        { name: 'Electronics', description: 'Electronic devices and components' },
        { name: 'Furniture', description: 'Office and home furniture' },
        { name: 'Stationery', description: 'Office supplies and writing materials' },
        { name: 'Clothing', description: 'Apparel and accessories' },
        { name: 'Food & Beverages', description: 'Food items and drinks' },
      ]);

      // Suppliers
      await Supplier.insertMany([
        { 
          name: 'Tech Supply Co.', 
          contactPerson: 'John Smith',
          email: 'john@techsupply.com',
          phone: '+1 (555) 123-4567',
          address: '123 Tech Street, San Francisco, CA'
        },
        { 
          name: 'Office Furniture Inc.', 
          contactPerson: 'Sarah Johnson',
          email: 'sarah@officefurniture.com',
          phone: '+1 (555) 987-6543',
          address: '456 Business Ave, New York, NY'
        },
        { 
          name: 'Stationery World', 
          contactPerson: 'Mike Wilson',
          email: 'mike@stationeryworld.com',
          phone: '+1 (555) 456-7890',
          address: '789 Paper Road, Chicago, IL'
        },
      ]);

      // Products
      await Product.insertMany([
        {
          name: 'Laptop Pro X1',
          sku: 'LP-001',
          description: '15-inch laptop with 16GB RAM, 512GB SSD',
          category: 'Electronics',
          price: 1299.99,
          cost: 950.00,
          quantity: 25,
          reorderLevel: 10,
          unit: 'pcs',
          location: 'Warehouse A'
        },
        {
          name: 'Wireless Mouse',
          sku: 'WM-002',
          description: 'Bluetooth wireless mouse',
          category: 'Electronics',
          price: 29.99,
          cost: 12.50,
          quantity: 3,
          reorderLevel: 10,
          unit: 'pcs',
          location: 'Warehouse B'
        },
        {
          name: 'Office Chair',
          sku: 'OC-003',
          description: 'Ergonomic office chair',
          category: 'Furniture',
          price: 249.99,
          cost: 180.00,
          quantity: 15,
          reorderLevel: 5,
          unit: 'pcs',
          location: 'Warehouse C'
        },
      ]);

      console.log('✅ Initial data seeded successfully!');
    }
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
};

// Routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/suppliers', supplierRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Inventory Management System API',
    endpoints: {
      products: '/api/products',
      categories: '/api/categories',
      suppliers: '/api/suppliers',
      health: '/api/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
