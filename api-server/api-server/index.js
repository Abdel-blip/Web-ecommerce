const express = require("express");
const bodyParser = require("body-parser");
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// JWT Secret Key (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

let cart = [];
let savedProfiles = []; // Store user profiles

app.get("/api/products", (req, res) => {
  let products = [
    {
      productID: "REFAZER",
      productTitle: "Tablette SAM 12 Pouce",
      productImage: "samsung-tab-12.png",
      category: "tablet",
      prouctPrice: "2334 DH",
    },
    {
      productID: "EFRRR",
      productTitle: "IPhone 14",
      productImage: "iphone-14.png",
      category: "phone",
      prouctPrice: "11000 DH",
    },
    {
      productID: "REFAZER",
      productTitle: "Tablette SAM 12 Pouce",
      productImage: "samsung-tab-12.png",
      category: "tablet",
      prouctPrice: "2334 DH",
    },
    {
      productID: "SQZEE",
      productTitle: "Smart TV 48 Pouce",
      productImage: "tv-samsung-48.png",
      category: "smarttv",
      prouctPrice: "8000 DH",
    },
    {
      productID: "RTVVV",
      productTitle: "IPhone 14",
      productImage: "iphone-14.png",
      category: "phone",
      prouctPrice: "11000 DH",
    },
    {
      productID: "SQZEE",
      productTitle: "Smart TV 48 Pouce",
      productImage: "tv-samsung-48.png",
      category: "smarttv",
      prouctPrice: "8000 DH"
    },
    {
      productID: "REFAZER",
      productTitle: "Tablette SAM 12 Pouce",
      productImage: "samsung-tab-12.png",
      category: "tablet",
      prouctPrice: "2334 DH",
    },
    {
      productID: "SQZEE",
      productTitle: "Smart TV 48 Pouce",
      productImage: "tv-samsung-48.png",
      category: "smarttv",
      prouctPrice: "8000 DH"
    },

    {
      productID: "REFAZER",
      productTitle: "Tablette SAM 12 Pouce",
      productImage: "samsung-tab-12.png",
      category: "tablet",
      prouctPrice: "2334 DH",
    },
  ];
  res.send(products);
});

app.post("/api/cart", (req, res) => {
  cart = req.body;
  setTimeout(() => res.status(201).send(), 20);
});

app.get("/api/cart", (req, res) => res.send(cart));

// Sign-in endpoint (legacy - kept for backward compatibility)
app.post("/api/signin", (req, res) => {
  const { email, password } = req.body;

  // Simple validation
  if (!email || !password) {
    return res.status(400).json({ 
      message: 'Email and password are required' 
    });
  }

  // Mock authentication - in a real app, you would check against a database
  // For demo purposes, accept any email/password combination
  // You can add specific test credentials here
  const mockUsers = [
    { email: 'admin@example.com', password: 'admin123' },
    { email: 'user@example.com', password: 'user123' },
    { email: 'test@test.com', password: 'test123' }
  ];

  // Check if credentials match (optional - for demo, accept any valid email format)
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  if (!isValidEmail) {
    return res.status(400).json({ 
      message: 'Invalid email format' 
    });
  }

  // Return a mock user object
  const user = {
    email: email,
    Nom: 'User',
    Prenom: 'Test',
    Telephone: 123456789
  };

  // Simulate a small delay
  setTimeout(() => {
    res.status(200).json(user);
  }, 500);
});

// New authentication endpoint with JWT token support
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ 
      message: 'Email and password are required' 
    });
  }

  // Validate email format
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  if (!isValidEmail) {
    return res.status(400).json({ 
      message: 'Invalid email format' 
    });
  }

  // In a real application, you would:
  // 1. Hash the password and compare with stored hash
  // 2. Query the database for the user
  // 3. Verify credentials
  
  // For demo purposes, we accept any valid email format
  // In production, implement proper authentication logic here
  
  // Create user payload
  const userPayload = {
    email: email,
    Nom: 'User',
    Prenom: 'Test',
    Telephone: 123456789
  };

  // Generate JWT token (expires in 24 hours)
  const token = jwt.sign(
    { 
      email: email,
      userId: email // In production, use actual user ID
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Simulate a small delay
  setTimeout(() => {
    res.status(200).json({
      token: token,
      user: userPayload,
      email: email
    });
  }, 500);
});

// Save user profile endpoint
app.post("/api/profile", (req, res) => {
  const profile = req.body;

  // Validate required fields
  if (!profile.email) {
    return res.status(400).json({ 
      message: 'Email is required' 
    });
  }

  // Check if profile already exists
  const existingIndex = savedProfiles.findIndex(p => p.email === profile.email);
  
  if (existingIndex >= 0) {
    // Update existing profile
    savedProfiles[existingIndex] = profile;
  } else {
    // Add new profile
    savedProfiles.push(profile);
  }

  // Simulate a small delay
  setTimeout(() => {
    res.status(200).json({ 
      message: 'Profile saved successfully',
      profile: profile 
    });
  }, 300);
});

// Get user profile endpoint
app.get("/api/profile/:email", (req, res) => {
  const { email } = req.params;
  const profile = savedProfiles.find(p => p.email === email);
  
  if (profile) {
    res.status(200).json(profile);
  } else {
    res.status(404).json({ message: 'Profile not found' });
  }
});

// Logout endpoint - invalidate token
app.post("/api/auth/logout", (req, res) => {
  const { token } = req.body;

  // In a real application, you would:
  // 1. Verify the token
  // 2. Add it to a blacklist (Redis, database, etc.)
  // 3. Invalidate the token on the server side
  
  // For demo purposes, we'll just acknowledge the logout
  // In production, implement proper token invalidation
  
  try {
    // Verify token format (basic check)
    if (token) {
      // Here you would typically:
      // - Decode the token
      // - Add to blacklist
      // - Log the logout event
      
      console.log('User logged out, token invalidated:', token.substring(0, 20) + '...');
    }

    // Simulate a small delay
    setTimeout(() => {
      res.status(200).json({ 
        message: 'Logout successful',
        success: true 
      });
    }, 200);
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      message: 'Logout failed',
      success: false 
    });
  }
});

const port = 3000;

app.listen(port, () => console.log(`API Server listening on port ${port}`));


