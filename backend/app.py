from flask import Flask, send_from_directory, jsonify
import os

app = Flask(__name__)

# Path to the frontend directory
FRONTEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'parfums-storeFront2'))

@app.route('/')
def index():
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/shop')
def shop():
    # Based on the file structure, product.html seems to be the shop page
    return send_from_directory(FRONTEND_DIR, 'product.html')

@app.route('/about')
def about():
    return send_from_directory(FRONTEND_DIR, 'about.html')

@app.route('/contact')
def contact():
    return send_from_directory(FRONTEND_DIR, 'contact.html')

@app.route('/api/products')
def get_products():
    return send_from_directory(FRONTEND_DIR, 'products.json')

# Serve static files (CSS, JS, images)
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(FRONTEND_DIR, path)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
