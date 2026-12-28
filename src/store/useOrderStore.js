import { create } from "zustand";
import { api } from "../services/api";


export const useOrderStore = create((set,get) => ({
    orders:[],
    loading:false,

    fetchOrder: async () => {
        set({loading:true});
        try {
            set({orders:await api.orders(),loading:false})
        } catch (error) {
            set({loading:false})
        }
    },

    placeOrder: async (order) => {
        const created = await api.addOrder(order);
        await get().fetchOrder();
        return created;
    },

    updateStatus: async (id,status) => {
        await api.updateOrder(id,{status});
        await get.fetchOrder();
    },

    removeOrder:async (id) => {
        await api.deleteOrder(id);
        await get().fetchOrder();
    }
}))