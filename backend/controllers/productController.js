const Product = require('../models/Product');
const StockTransaction = require('../models/StockTransaction');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
};

// Get single product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
};

// Create product
exports.createProduct = async (req, res) => {
  try {
    const productData = {
      ...req.body,
      createdBy: req.headers['x-user-role'] || 'Admin'
    };

    const product = new Product(productData);
    await product.save();

    // Create initial stock transaction if quantity > 0
    if (product.quantity > 0) {
      const transaction = new StockTransaction({
        product: product._id,
        transactionType: 'IN',
        quantity: product.quantity,
        previousQuantity: 0,
        newQuantity: product.quantity,
        reference: 'Initial Stock',
        notes: 'Product creation',
        performedBy: productData.createdBy
      });
      await transaction.save();
    }

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'SKU already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'SKU already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Soft delete
    product.isActive = false;
    await product.save();

    res.json({
      success: true,
      message: 'Product deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
};

// Update stock
exports.updateStock = async (req, res) => {
  try {
    const { transactionType, quantity, reference, notes } = req.body;
    const performedBy = req.headers['x-user-role'] || 'Admin';

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const previousQuantity = product.quantity;
    let newQuantity = previousQuantity;

    if (transactionType === 'IN') {
      newQuantity += quantity;
    } else if (transactionType === 'OUT') {
      if (previousQuantity < quantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock'
        });
      }
      newQuantity -= quantity;
    } else {
      newQuantity = quantity;
    }

    // Update product
    product.quantity = newQuantity;
    await product.save();

    // Create transaction record
    const transaction = new StockTransaction({
      product: product._id,
      transactionType,
      quantity,
      previousQuantity,
      newQuantity,
      reference,
      notes,
      performedBy
    });
    await transaction.save();

    res.json({
      success: true,
      message: 'Stock updated successfully',
      data: {
        product,
        transaction
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating stock',
      error: error.message
    });
  }
};

// Get low stock alerts - FIXED VERSION
exports.getLowStockAlerts = async (req, res) => {
  try {
    // First approach: Using MongoDB's $expr operator
    const lowStockProducts = await Product.find({
      $expr: { $lte: ["$quantity", "$reorderLevel"] },
      isActive: true
    }).sort({ quantity: 1 });

    // Alternative approach if above doesn't work:
    // const allProducts = await Product.find({ isActive: true });
    // const lowStockProducts = allProducts.filter(product => 
    //   product.quantity <= product.reorderLevel
    // );

    res.json({
      success: true,
      data: lowStockProducts,
      count: lowStockProducts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching low stock alerts',
      error: error.message
    });
  }
};

// Get product stock history
exports.getStockHistory = async (req, res) => {
  try {
    const transactions = await StockTransaction.find({
      product: req.params.id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: transactions,
      count: transactions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching stock history',
      error: error.message
    });
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { sku: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } }
      ],
      isActive: true
    }).sort({ name: 1 });

    res.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching products',
      error: error.message
    });
  }
};