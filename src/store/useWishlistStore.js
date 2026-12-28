import { create } from "zustand";
import { useAuthStore } from "./useAuthStore";
import { api } from "../services/api";


export const useWishlistStore = create((set,get) => ({
    items:[],

    fetchWishlist:async (userId = useAuthStore.getState().user?.id) => {
        if(!userId) return set({items:[]});

        const data = await api.wishlist(userId);
        set({items:data});
    },

    toggle: async (product) => {
        const userId = useAuthStore.getState().user?.id;
        if(!userId) return;

        const productId = product.productId ?? product.id;
        const existing = get().items.find((p) => p.productId === productId);

        if(existing) {
            await api.deleteWishlistItem(existing.id);
            set((state) => ({
                items:state.items.filter((p) => p.id !== existing.id)
            }))
            return;
        }

        const {id:_ignored,...productFields} = product;
        const created = await api.addWishlistItem({
            ...productFields,
            productId,
            userId
        })
        set((state) => ({items:[...state.items,created]}))
    },

    has:(productId) => get().items.some((p) => p.productId === productId),
    
    remove:async (id) => {
        await api.deleteWishlistItem(id);
        set((state) => ({
            items:state.items.filter((p) => p.id !== id)
        }))
    },

    resetWishlist:() => set({items:[]}) 

}))