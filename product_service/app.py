from flask import Flask, jsonify

app = Flask(__name__)

PRODUCTS = [
    {"id": 1, "name": "Laptop Pro 14", "category": "Electronics",
     "description": "14 inch ultrabook with 16GB RAM and 512GB SSD."},
    {"id": 2, "name": "Noise Cancelling Headphones", "category": "Electronics",
     "description": "Wireless over-ear headphones with active noise cancelling."},
    {"id": 3, "name": "4K Monitor 27", "category": "Electronics",
     "description": "27 inch 4K IPS monitor, 144Hz refresh rate."}
]

@app.route("/api/products")
def get_products():
    return jsonify(PRODUCTS)

@app.route("/api/products/<int:pid>")
def get_product(pid):
    for p in PRODUCTS:
        if p["id"] == pid:
            return jsonify(p)
    return jsonify({"error": "Product not found"}), 404

@app.route("/")
def health():
    return jsonify({"status": "ok", "service": "product_service"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)
