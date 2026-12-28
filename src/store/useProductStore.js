import { create } from "zustand";
import { api } from "../services/api";


export const useProductStore = create((set,get) => ({
    products:[],
    categories:[],
    loading:false,
    error:"",

    fetchProducts: async () => {
        set({loading:true,error:""});
        try {
            const products = await api.products();
            const categories = await api.categories();
            set({products,categories,loading:false})
        } catch (error) {
            set({loading:false,error:error.message})
        }
    },

    saveProduct:async (product) => {
        const saved = product.id
        ? await api.updateProduct(product.id,product)
        : await api.addProduct(product);

        await get().fetchProducts();
        return saved;
    },

    removeProduct:async (id) => {
        await api.deleteProduct(id);
        await get().fetchProducts();
    },

    saveCategory: async (name) => {
        const created = await api.addCategory({name});
        set((state) => ({categories:[...state.categories,created]}))
    },

    removeCategory:async (id) => {
        await api.deleteCategory(id);
        await get().fetchProducts();
    },

    
}))