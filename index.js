const express = require("express");
const app = express();
app.use(express.json());

function getProductsCallback(cb) {
  setTimeout(() => {
    cb(null, [
      { id: 1, name: "product1", price: 100 },
      { id: 2, name: "product2", price: 200 },
      { id: 3, name: "product3", price: 300 },
    ]);
  }, 500);
}

app.get("/products", (req, res) => {
  getProductsCallback((err, products) => {
    if (err) return res.status(500).send("Error loading products");
    res.json(products);
  });
});

function processOrderPromise(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      order ? resolve({ status: "processed", order }) : reject("Invalid order");
    }, 700);
  });
}

app.post("/order", (req, res) => {
  processOrderPromise(req.body)
    .then((result) => res.json(result))
    .catch((err) => res.status(400).send(err));
});

function confirmOrder(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ orderId, confirmed: true }), 500);
  });
}

app.get("/confirm/:id", async (req, res) => {
  try {
    const result = await confirmOrder(req.params.id);
    res.json(result);
  } catch (e) {
    res.status(500).send("Confirmation failed");
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
