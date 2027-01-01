import { create } from "zustand";
import { api } from "../services/api";


export const useOrderStore = create((set,get) => ({
    orders:[],
    loading:false,

    fetchOrders: async () => {
        set({loading:true});
        try {
            set({orders:await api.orders(),loading:false})
        } catch (error) {
            set({loading:false})
        }
    },

    placeOrder: async (order) => {
        const created = await api.addOrder(order);
        await get().fetchOrders();
        return created;
    },

    updateStatus: async (id,status) => {
        await api.updateOrder(id,{status});
        await get().fetchOrders();
    },

    removeOrder:async (id) => {
        await api.deleteOrder(id);
        await get().fetchOrders();
    }
}))