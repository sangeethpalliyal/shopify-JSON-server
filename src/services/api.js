// const API_URL = "http://localhost:3001";


// const request = async (path,options={}) => {
//     const response = await fetch(`${API_URL}${path}`,{
//         headers:{"Content-Type":"application/json",...options.headers},
//         ...options,
//     });

//     if(!response.ok) throw new Error(`API error (${response.status})`);
//     if(response.status === 204) return null;
//     return response.json();
// }

// export const api = {
//     products:() => request("/products"),
//     product:(id) => request(`/products/${id}`),
//     addProduct:(data) => request("/products",{method:"POST",body:JSON.stringify(data)}),
//     updateProduct:(id,data) => request(`/products/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
//     deleteProduct:(id) => request(`/products/${id}`,{method:"DELETE"}),

//     categories:() => request("/categories"),
//     addCategory:(data) => request("/categories",{method:"POST",body:JSON.stringify(data)}),
//     deleteCategory:(id) => request(`/categories/${id}`,{method:"DELETE"}),

//     users:() => request("/users"),
//     addUser:(data) => request("/users",{method:"POST",body:JSON.stringify(data)}),
//     updateUser:(id,data) => request(`/users/${id}`,{method:"PATCH",body:JSON.stringify(data)}),

//     orders:() => request("/orders"),
//     addOrder:(data) => request("/orders",{method:"POST",body:JSON.stringify(data)}),
//     updateOrder:(id,data) => request(`/orders/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
//     deleteOrder:(id) => request(`/orders/${id}`,{method:"DELETE"}),

//     cart:(userId) => request(`/cart?userId=${encodeURIComponent(userId)}`),
//     addCartItem:(data) => request("/cart",{method:"POST",body:JSON.stringify(data)}),
//     updateCartItem:(id,data) => request(`/cart/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
//     deleteCartItem:(id) => request(`/cart/${id}`,{method:"DELETE"}),

//     wishlist:(userId) => request(`/wishlist?userId=${encodeURIComponent(userId)}`),
//     addWishlistItem:(data) => request("/wishlist",{method:"POST",body:JSON.stringify(data)}),
//     deleteWishlistItem:(id) => request(`/wishlist/${id}`,{method:"DELETE"})
     
// }

import axios from "axios";

const client = axios.create({
  baseURL: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

const request = async (config) => {
  try {
    const response = await client(config);
    return response.status === 204 ? null : response.data;
  } catch (error) {
    const status = error.response?.status;
    throw new Error(status ? `API error (${status})` : error.message);
  }
};

export const api = {
  products: () => request({ url: "/products" }),
  product: (id) => request({ url: `/products/${id}` }),
  addProduct: (data) => request({ url: "/products", method: "POST", data }),
  updateProduct: (id, data) => request({ url: `/products/${id}`, method: "PATCH", data }),
  deleteProduct: (id) => request({ url: `/products/${id}`, method: "DELETE" }),

  categories: () => request({ url: "/categories" }),
  addCategory: (data) => request({ url: "/categories", method: "POST", data }),
  deleteCategory: (id) => request({ url: `/categories/${id}`, method: "DELETE" }),

  users: () => request({ url: "/users" }),
  addUser: (data) => request({ url: "/users", method: "POST", data }),
  updateUser: (id, data) => request({ url: `/users/${id}`, method: "PATCH", data }),

  orders: () => request({ url: "/orders" }),
  addOrder: (data) => request({ url: "/orders", method: "POST", data }),
  updateOrder: (id, data) => request({ url: `/orders/${id}`, method: "PATCH", data }),
  deleteOrder: (id) => request({ url: `/orders/${id}`, method: "DELETE" }),

  cart: (userId) => request({ url: "/cart", params: { userId } }),
  addCartItem: (data) => request({ url: "/cart", method: "POST", data }),
  updateCartItem: (id, data) => request({ url: `/cart/${id}`, method: "PATCH", data }),
  deleteCartItem: (id) => request({ url: `/cart/${id}`, method: "DELETE" }),

  wishlist: (userId) => request({ url: "/wishlist", params: { userId } }),
  addWishlistItem: (data) => request({ url: "/wishlist", method: "POST", data }),
  deleteWishlistItem: (id) => request({ url: `/wishlist/${id}`, method: "DELETE" }),
};
