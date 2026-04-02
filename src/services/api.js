const FAKE_STORE_API_URL = 'https://fakestoreapi.com';

const FALLBACK_CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing"];

const FALLBACK_PRODUCTS = [
  { id: 1, title: "Foldsack No. 1 Backpack", price: 109.95, description: "Your perfect pack for everyday use and walks in the forest.", category: "men's clothing", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400", rating: { rate: 3.9, count: 120 } },
  { id: 2, title: "Casual Premium T-Shirts", price: 22.3, description: "Slim-fitting style, contrast raglan long sleeve.", category: "men's clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400", rating: { rate: 4.1, count: 259 } },
  { id: 3, title: "Cotton Jacket", price: 55.99, description: "Great outerwear jackets for Spring/Autumn/Winter.", category: "men's clothing", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400", rating: { rate: 4.7, count: 500 } },
  { id: 5, title: "Silver Dragon Bracelet", price: 695, description: "Inspired by the mythical water dragon.", category: "jewelery", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400", rating: { rate: 4.6, count: 400 } },
  { id: 6, title: "Solid Gold Petite Micropave", price: 168, description: "Satisfaction Guaranteed.", category: "jewelery", image: "https://images.unsplash.com/photo-1599643478524-fb524b0561a0?auto=format&fit=crop&q=80&w=400", rating: { rate: 3.9, count: 70 } },
  { id: 9, title: "Portable External Hard Drive", price: 64, description: "USB 3.0 and USB 2.0 Compatibility Fast data transfers.", category: "electronics", image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&q=80&w=400", rating: { rate: 3.3, count: 203 } },
  { id: 10, title: "Internal SSD - SATA III", price: 109, description: "Easy upgrade for faster boot up, shutdown, application load and response.", category: "electronics", image: "https://images.unsplash.com/photo-1597849005574-62f5892556bb?auto=format&fit=crop&q=80&w=400", rating: { rate: 2.9, count: 470 } }
];

const getCustomProducts = () => {
  return JSON.parse(localStorage.getItem('custom_products') || '[]');
};

const setCustomProducts = (products) => {
  localStorage.setItem('custom_products', JSON.stringify(products));
};

const mergeLocalProducts = (fakeStoreItems) => {
  const custom = getCustomProducts();
  const deletedIds = JSON.parse(localStorage.getItem('deleted_products') || '[]');
  
  const merged = fakeStoreItems
    .filter(item => !deletedIds.includes(String(item.id)))
    .map(item => {
      const override = custom.find(c => String(c.id) === String(item.id));
      return override ? override : item;
    });
    
  const created = custom.filter(c => String(c.id).startsWith('custom_') && !deletedIds.includes(String(c.id)));
  return [...created, ...merged];
};

export const api = {
  // ====== PUBLIC API (FakeStoreAPI) ======
  async getProducts() {
    let data;
    try {
      const res = await fetch(`${FAKE_STORE_API_URL}/products`);
      if (!res.ok) throw new Error('Network response was not ok');
      data = await res.json();
    } catch (error) {
      console.warn('FakeStoreAPI failed (CORS/523), using fallback products:', error);
      data = [...FALLBACK_PRODUCTS];
    }
    return { data: mergeLocalProducts(data), status: 200 };
  },

  async getProduct(id) {
    const deletedIds = JSON.parse(localStorage.getItem('deleted_products') || '[]');
    if (deletedIds.includes(String(id))) {
      throw new Error('Product not found');
    }

    const custom = getCustomProducts();
    const local = custom.find(c => String(c.id) === String(id));
    if (local) {
      return { data: local, status: 200 };
    }
    
    let data;
    try {
      const res = await fetch(`${FAKE_STORE_API_URL}/products/${id}`);
      if (!res.ok) throw new Error('Network response was not ok');
      data = await res.json();
    } catch (error) {
      console.warn('FakeStoreAPI failed, using fallback product:', error);
      data = FALLBACK_PRODUCTS.find(p => String(p.id) === String(id));
      if (!data) throw new Error('Product not found in fallback data');
    }
    return { data, status: 200 };
  },

  async getCategories() {
    try {
      const res = await fetch(`${FAKE_STORE_API_URL}/products/categories`);
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      return { data, status: 200 };
    } catch (error) {
      console.warn('FakeStoreAPI failed, using fallback categories:', error);
      return { data: FALLBACK_CATEGORIES, status: 200 };
    }
  },

  // ====== MOCK API (Auth & Admin CRUD) ======
  async login({ email, password }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const user = { 
            id: 1, 
            email, 
            name: email.split('@')[0], 
            role: email.includes('admin') ? 'admin' : 'user' 
          };
          const mockToken = `mock.jwt.token.${Date.now()}`;
          resolve({ 
            data: { user, token: mockToken }, 
            status: 200 
          });
        } else {
          reject({ error: 'Invalid credentials', status: 401 });
        }
      }, 800);
    });
  },

  async register({ email, password, name }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && name) {
          const user = { 
            id: Date.now(), 
            email, 
            name, 
            role: email.includes('admin') ? 'admin' : 'user' 
          };
          const mockToken = `mock.jwt.token.${Date.now()}`;
          resolve({ 
            data: { user, token: mockToken }, 
            status: 201 
          });
        } else {
          reject({ error: 'Missing required fields', status: 400 });
        }
      }, 800);
    });
  },

  async createProduct(productData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = getCustomProducts();
        const newProduct = {
          id: `custom_${Date.now()}`,
          ...productData,
          price: Number(productData.price),
          isCustom: true
        };
        products.push(newProduct);
        setCustomProducts(products);
        resolve({ data: newProduct, status: 201 });
      }, 500);
    });
  },

  async updateProduct(id, productData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const products = getCustomProducts();
        const index = products.findIndex(p => String(p.id) === String(id));
        
        if (index > -1) {
          products[index] = { ...products[index], ...productData, price: Number(productData.price || products[index].price), isCustom: true };
          setCustomProducts(products);
          resolve({ data: products[index], status: 200 });
        } else {
          // If overwriting a fakestore item for the first time
          const newOverride = { id, ...productData, price: Number(productData.price), isCustom: true };
          products.push(newOverride);
          setCustomProducts(products);
          resolve({ data: newOverride, status: 200 });
        }
      }, 500);
    });
  },

  async deleteProduct(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const products = getCustomProducts();
        const newProducts = products.filter(p => String(p.id) !== String(id));
        
        const deletedIds = JSON.parse(localStorage.getItem('deleted_products') || '[]');
        if (!String(id).startsWith('custom_') && !deletedIds.includes(String(id))) {
          deletedIds.push(String(id));
          localStorage.setItem('deleted_products', JSON.stringify(deletedIds));
        }
        
        setCustomProducts(newProducts);
        resolve({ data: { message: 'Deleted successfully' }, status: 200 });
      }, 500);
    });
  }
};
