const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1'],
    default: 1
  },
  selectedVariant: {
    type: Object,
    default: {}
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [cartItemSchema],
  totalPrice: {
    type: Number,
    default: 0,
    min: [0, 'Total price cannot be negative']
  },
  totalItems: {
    type: Number,
    default: 0,
    min: [0, 'Total items cannot be negative']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update totals before saving
cartSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  this.totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
  next();
});

// Static method to calculate total price
cartSchema.methods.calculateTotal = async function() {
  await this.populate('items.product', 'price');

  this.totalPrice = this.items.reduce((total, item) => {
    const price = item.product.price || 0;
    return total + (price * item.quantity);
  }, 0);

  return this.totalPrice;
};

// Method to add item to cart
cartSchema.methods.addItem = function(productId, quantity = 1, variant = {}) {
  const existingItem = this.items.find(item =>
    item.product.toString() === productId.toString() &&
    JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    this.items.push({
      product: productId,
      quantity,
      selectedVariant: variant
    });
  }
};

// Method to remove item from cart
cartSchema.methods.removeItem = function(productId, variant = {}) {
  this.items = this.items.filter(item =>
    !(item.product.toString() === productId.toString() &&
      JSON.stringify(item.selectedVariant) === JSON.stringify(variant))
  );
};

// Method to update item quantity
cartSchema.methods.updateQuantity = function(productId, quantity, variant = {}) {
  const item = this.items.find(item =>
    item.product.toString() === productId.toString() &&
    JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
  );

  if (item) {
    item.quantity = quantity;
    if (item.quantity <= 0) {
      this.removeItem(productId, variant);
    }
  }
};

// Method to clear cart
cartSchema.methods.clearCart = function() {
  this.items = [];
  this.totalPrice = 0;
  this.totalItems = 0;
};

module.exports = mongoose.model('Cart', cartSchema);
