const express = require('express');
const app = express();

// Sample collection data (could be anything, e.g., users, products)
const users = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" }
];

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Smartphone", price: 699 }
];

// Middleware to set the response format to JSON by default
app.use(express.json());

// Root route

// Route to get the users collection

// Route to get the products collection

// Catch-all route for invalid URLs

module.exports = app;  // Export the app for use in other files (e.g., for testing)
