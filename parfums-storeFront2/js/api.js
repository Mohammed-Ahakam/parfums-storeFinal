const API_URL = '';

async function fetchProducts() {
    try {
        console.log("Attempting to fetch products.json...");
        const response = await fetch('products.json');
        if (!response.ok) {
            throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Successfully fetched products.json");
        return data;
    } catch (error) {
        console.warn('Error fetching products.json (likely CORS or file protocol limitation):', error);

        // Fallback to local data if available (defined in products.js)
        if (typeof localProductsData !== 'undefined') {
            console.log("Falling back to localProductsData from products.js");
            return localProductsData;
        }

        return [];
    }
}
