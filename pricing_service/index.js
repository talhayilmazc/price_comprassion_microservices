const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());

const PRICING = {
  1: [
    { dealerId: "d1", dealerName: "TechStore", price: 1499.99, currency: "USD" },
    { dealerId: "d2", dealerName: "MegaElectro", price: 1449.0, currency: "USD" },
    { dealerId: "d3", dealerName: "BudgetTech", price: 1399.0, currency: "USD" }
  ],
  2: [
    { dealerId: "d1", dealerName: "TechStore", price: 299.99, currency: "USD" },
    { dealerId: "d4", dealerName: "AudioWorld", price: 279.0, currency: "USD" }
  ],
  3: [
    { dealerId: "d2", dealerName: "MegaElectro", price: 499.0, currency: "USD" },
    { dealerId: "d3", dealerName: "BudgetTech", price: 479.0, currency: "USD" }
  ]
};

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "pricing_service" });
});

app.get("/api/dealers", (req, res) => {
  const productId = parseInt(req.query.productId, 10);
  if (!productId) return res.status(400).json({ error: "productId required" });
  const dealers = (PRICING[productId] || []).map(d => ({
    dealerId: d.dealerId,
    dealerName: d.dealerName
  }));
  res.json(dealers);
});

app.get("/api/prices", (req, res) => {
  const productId = parseInt(req.query.productId, 10);
  const dealerId = req.query.dealerId;
  if (!productId || !dealerId) {
    return res.status(400).json({ error: "productId and dealerId required" });
  }
  const dealers = PRICING[productId] || [];
  const found = dealers.find(d => d.dealerId === dealerId);
  if (!found) return res.status(404).json({ error: "Price not found" });
  res.json(found);
});

app.get("/api/prices/all", (req, res) => {
  const productId = parseInt(req.query.productId, 10);
  if (!productId) return res.status(400).json({ error: "productId required" });
  res.json(PRICING[productId] || []);
});

app.listen(PORT, () => {
  console.log(`Pricing service listening on port ${PORT}`);
});
