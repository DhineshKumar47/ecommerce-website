const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory product data
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    description: "Feature-rich smartwatch with health monitoring",
    price: 199.99
  },
  {
    id: 3,
    name: "Laptop Backpack",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
    description: "Durable laptop backpack with USB charging port",
    price: 49.99
  },
  {
    id: 4,
    name: "Wireless Mouse",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300",
    description: "Ergonomic wireless mouse with precision tracking",
    price: 29.99
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
    description: "RGB mechanical keyboard with customizable keys",
    price: 89.99
  },
  {
    id: 6,
    name: "Portable Speaker",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300",
    description: "Waterproof portable Bluetooth speaker",
    price: 79.99
  }
];

// Routes
app.get('/api/products', (req, res) => {
  try {
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.post('/api/orders', (req, res) => {
  try {
    const { firstName, lastName, address, items, total } = req.body;

    if (!firstName || !lastName || !address) {
      return res.status(400).json({ 
        error: 'First name, last name, and address are required' 
      });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart cannot be empty' });
    }

    const order = {
      id: Date.now(),
      customer: { firstName, lastName, address },
      items,
      total,
      date: new Date().toISOString()
    };

    console.log('Order placed:', order);

    res.json({ 
      success: true, 
      message: 'Order placed successfully!', 
      orderId: order.id 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});