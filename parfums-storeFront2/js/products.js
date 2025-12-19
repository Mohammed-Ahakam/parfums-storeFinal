
// Backup Data for Offline Mode (if JSON fetch fails due to CORS)
const localProductsData = [
    {
        "id": 1,
        "name": "Midnight Oud",
        "brand": "Arabian Nights",
        "price": 25.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        "category": "Oud",
        "gender": "Unisex",
        "notes": "Agarwood, Rose, Amber"
    },
    {
        "id": 2,
        "name": "Velvet Rose",
        "brand": "Luxe Scents",
        "price": 18.50,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        "category": "Floral",
        "gender": "Women",
        "notes": "Damask Rose, Clove, Praline"
    },
    {
        "id": 8,
        "name": "Forest Rain",
        "brand": "Nature's Call",
        "price": 22.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Men",
        "notes": "Pine, Cedar, Moss"
    },
    {
        "id": 9,
        "name": "Jasmine Bloom",
        "brand": "Floral Fantasy",
        "price": 19.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80",
        "category": "Floral",
        "gender": "Women",
        "notes": "Jasmine, Tuberose, Ylang-Ylang"
    },
    {
        "id": 14,
        "name": "Sauvage (Inspired)",
        "brand": "Dior",
        "price": 30.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&w=600&q=80",
        "category": "Fresh",
        "gender": "Men",
        "notes": "Bergamot, Pepper, Ambroxan"
    },
    {
        "id": 15,
        "name": "Bleu de Chanel (Inspired)",
        "brand": "Chanel",
        "price": 32.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1512777576244-b846ac3d816f?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Men",
        "notes": "Grapefruit, Incense, Ginger"
    },
    {
        "id": 18,
        "name": "Tobacco Vanille (Inspired)",
        "brand": "Tom Ford",
        "price": 48.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=600&q=80",
        "category": "Spicy",
        "gender": "Unisex",
        "notes": "Tobacco Leaf, Vanilla, Cocoa"
    },
    {
        "id": 19,
        "name": "Oud Wood (Inspired)",
        "brand": "Tom Ford",
        "price": 48.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Unisex",
        "notes": "Oud, Sandalwood, Cardamom"
    },
    {
        "id": 20,
        "name": "Lost Cherry (Inspired)",
        "brand": "Tom Ford",
        "price": 52.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=600&q=80",
        "category": "Fruity",
        "gender": "Unisex",
        "notes": "Black Cherry, Almond, Tonka"
    },
    {
        "id": 22,
        "name": "Delina (Inspired)",
        "brand": "Parfums de Marly",
        "price": 42.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=600&q=80",
        "category": "Floral",
        "gender": "Women",
        "notes": "Lychee, Rhubarb, Rose"
    },
    {
        "id": 23,
        "name": "Herod (Inspired)",
        "brand": "Parfums de Marly",
        "price": 40.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Men",
        "notes": "Tobacco, Cinnamon, Vanilla"
    },
    {
        "id": 26,
        "name": "Silver Mountain Water (Inspired)",
        "brand": "Creed",
        "price": 45.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1613521140785-e85e427f8002?auto=format&fit=crop&w=600&q=80",
        "category": "Fresh",
        "gender": "Unisex",
        "notes": "Tea, Black Currant, Musk"
    },
    {
        "id": 27,
        "name": "Virgin Island Water (Inspired)",
        "brand": "Creed",
        "price": 46.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
        "category": "Fruity",
        "gender": "Unisex",
        "notes": "Coconut, Lime, Rum"
    },
    {
        "id": 28,
        "name": "Millisime Imperial (Inspired)",
        "brand": "Creed",
        "price": 45.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?auto=format&fit=crop&w=600&q=80",
        "category": "Fresh",
        "gender": "Unisex",
        "notes": "Sea Salt, Fruit, Musk"
    },
    {
        "id": 33,
        "name": "Acqua di Gio (Inspired)",
        "brand": "Giorgio Armani",
        "price": 28.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&fit=crop&w=600&q=80",
        "category": "Fresh",
        "gender": "Men",
        "notes": "Sea Notes, Lime, Jasmine"
    },
    {
        "id": 36,
        "name": "Jazz Club (Inspired)",
        "brand": "Maison Margiela",
        "price": 35.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        "category": "Boozy",
        "gender": "Men",
        "notes": "Rum, Tobacco, Vanilla"
    },
    {
        "id": 37,
        "name": "By the Fireplace (Inspired)",
        "brand": "Maison Margiela",
        "price": 35.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Unisex",
        "notes": "Chestnut, Wood, Vanilla"
    },
    {
        "id": 39,
        "name": "Angels' Share (Inspired)",
        "brand": "Kilian",
        "price": 60.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
        "category": "Boozy",
        "gender": "Unisex",
        "notes": "Cognac, Cinnamon, Praline"
    },
    {
        "id": 40,
        "name": "Black Phantom (Inspired)",
        "brand": "Kilian",
        "price": 58.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80",
        "category": "Gourmand",
        "gender": "Unisex",
        "notes": "Coffee, Rum, Chocolate"
    },
    {
        "id": 41,
        "name": "Good Girl Gone Bad (Inspired)",
        "brand": "Kilian",
        "price": 55.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80",
        "category": "Floral",
        "gender": "Women",
        "notes": "Osmanthus, Rose, Tuberose"
    },
    {
        "id": 47,
        "name": "Gentle Fluidity Gold (Inspired)",
        "brand": "Maison Francis",
        "price": 48.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
        "category": "Gourmand",
        "gender": "Unisex",
        "notes": "Vanilla, Amber, Musk"
    },
    {
        "id": 48,
        "name": "L'Homme Ideal (Inspired)",
        "brand": "Guerlain",
        "price": 30.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80",
        "category": "Gourmand",
        "gender": "Men",
        "notes": "Almond, Leather, Cherry"
    },
    {
        "id": 51,
        "name": "Terroni (Inspired)",
        "brand": "Orto Parisi",
        "price": 65.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=80",
        "category": "Woody",
        "gender": "Unisex",
        "notes": "Earth, Smoke, Woods"
    },
    {
        "id": 52,
        "name": "Megamare (Inspired)",
        "brand": "Orto Parisi",
        "price": 65.00,
        "size": "5ml",
        "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
        "category": "Marine",
        "gender": "Unisex",
        "notes": "Sea Water, Seaweed, Musk"
    }
];

// Provide a default empty array for main.js to use if it wants 'products' variable elsewhere
let products = [];
