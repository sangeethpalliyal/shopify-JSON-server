import { create } from "zustand";
import { useAuthStore } from "./useAuthStore";
import { api } from "../services/api";


export const useCartStore = create((set,get) => ({
    items:[],

    fetchCart: async(userId = useAuthStore.getState().user?.id) => {
        if(!userId) return set({items:[]});
        const data = await api.cart(userId);
        set({items:data});
    },

    addItem: async (product) => {
        const userId = useAuthStore.getState().user?.id;
        if(!userId) return;

        const productId = product.productId ?? product.id;
        const found = get().items.find((item) => item.productId === productId);

        if(found) {
            const updated = await api.updateCartItem(found.id,{
                quantity:found.quantity + 1,
            });
            set((state) => ({
                items:state.items.map((item) => 
                item.id === found.id ? updated : item
                )
            }));
            return;
        }
        const {id:_ignored,...productFields} = product;
        const created = await api.addCartItem({
            ...productFields,
            productId,
            userId,
            quantity:1
        });
        set((state) => ({items:[...state.items,created]}))
    },

    setQuantity:async (id,quantity) =>{
        const safeQuantity = Number.isFinite(quantity)
        ? Math.max(1,Math.floor(quantity))
        : 1;

        const updated = await updateCartItem(id,{quantity:safeQuantity});
        set((state) => ({
            items:state.items.map((item) => item.id === id ? updated : item)
        }))
    },
    
    removeItem:async(id) => {
        await api.deleteCartItem(id);
        set((state) => ({
            items:state.items.filter((item) => item.id !== id)
        }))
    },

    cleaeCart:async () => {
        const current = get().items;
        await Promise.all(current.map((item) => api.deleteCartItem(item.id)))
        set({items:[]});
    },

    resetCart:() => set({items:[]}),

    total: () => get().items.reduce((p,c) => p + Number(c.price || 0) * Number(c.quantity || 1),0)
}))