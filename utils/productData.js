// Product data management with Trickle Database
async function getProducts() {
  try {
    // Fetch products from Trickle Database
    const response = await trickleListObjects('product', 50, true);
    
    // Transform database objects to product format
    const products = response.items.map(item => ({
      id: item.objectId,
      name: item.objectData.name,
      description: item.objectData.description,
      price: item.objectData.price,
      originalPrice: item.objectData.originalPrice || null,
      category: item.objectData.category,
      brand: item.objectData.brand,
      image: item.objectData.image,
      inStock: item.objectData.inStock,
      featured: item.objectData.featured
    }));

    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    // Return fallback static data if database fails
    return getFallbackProducts();
  }
}

function getFallbackProducts() {
  return [
    {
      id: 'laptop-asus-rog',
      name: 'Laptop Gaming ASUS ROG Strix G15',
      description: 'Laptop gaming con procesador AMD Ryzen 7, RTX 3060, 16GB RAM, SSD 512GB',
      price: 25999,
      originalPrice: 29999,
      category: 'Laptops',
      brand: 'ASUS',
      image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      inStock: true,
      featured: true
    },
    {
      id: 'macbook-pro-m2',
      name: 'MacBook Pro M2 13 pulgadas',
      description: 'MacBook Pro con chip M2, 8GB memoria unificada, SSD 256GB, pantalla Retina',
      price: 32999,
      category: 'Laptops',
      brand: 'Apple',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      inStock: true,
      featured: true
    },
    {
      id: 'pc-gaming-intel',
      name: 'PC Escritorio Gaming Intel i7',
      description: 'PC Gaming completa Intel Core i7-12700K, RTX 3070, 32GB RAM, SSD 1TB',
      price: 45999,
      category: 'Computadoras',
      brand: 'Intel',
      image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      inStock: true,
      featured: false
    }
  ];
}