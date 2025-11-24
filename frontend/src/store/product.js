import { create } from "zustand";


export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      return { success: false, message: "Please fill in all fields." };
    }
    const res = await fetch("/api/products", { // vite config js add the prefix to /api
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct),
    })

    const resJson = await res.json();
    if (!resJson.success) return { success: false, message: resJson.message };

    set((state) => ({ products: [...state.products, resJson.data] }));
    return { success: true, message: "Product created successfully" };
  },
  fetchProducts: async () => {
    const res = await fetch("/api/products");
    const resJson = await res.json();
    set({ products: resJson.data });
  },
  deleteProduct: async (pid) => {
    const res = await fetch(`/api/products/${pid}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };

    set(state => ({ products: state.products.filter(product => product._id !== pid) }));
    return { success: true, message: data.message };
  },
  updateProduct: async (pid, updatedProduct) => {
    const res = await fetch(`/api/products/${pid}`, {
      method:"PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    });
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };
    
    // update the ui immediately, without needing a refresh
    set(state => ({
      products: state.products.map(product => product._id === pid ? data.data : product),
    }))
    
    return { success: true, message: data.message };
    
  }
}));