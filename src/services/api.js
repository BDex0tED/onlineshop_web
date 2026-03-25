const FAKE_STORE_API_URL = 'https://fakestoreapi.com';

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
    const res = await fetch(`${FAKE_STORE_API_URL}/products`);
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return { data: mergeLocalProducts(data), status: res.status };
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
    
    const res = await fetch(`${FAKE_STORE_API_URL}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    const data = await res.json();
    return { data, status: res.status };
  },

  async getCategories() {
    const res = await fetch(`${FAKE_STORE_API_URL}/products/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const data = await res.json();
    return { data, status: res.status };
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
