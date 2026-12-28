const API_URL = "http://localhost:3001";


const request = async (path,options={}) => {
    const response = await fetch(`${API_URL}${path}`,{
        headers:{"Content-Type":"application/json",...options.headers},
        ...options,
    });

    if(!response.ok) throw new Error(`API error (${response.status})`);
    if(response.status === 204) return null;
    return response.json();
}

export const api = {
    products:() => request("/products"),
    product:(id) => request(`/products/${id}`),
    addProduct:(data) => request("/products",{method:"POST",body:JSON.stringify(data)}),
    updateProduct:(id,data) => request(`/products/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
    deleteProduct:(id) => request(`/products/${id}`,{method:"DELETE"}),

    categories:() => request("/categories"),
    addCategory:(data) => request("/categories",{method:"POST",body:JSON.stringify(data)}),
    deleteCategory:(id) => request(`/categories/${id}`,{method:"DELETE"}),

    users:() => request("/users"),
    addUser:(data) => request("/users",{method:"POST",body:JSON.stringify(data)}),
    updateUser:(id,data) => request(`/users/${id}`,{method:"PATCH",body:JSON.stringify(data)}),

    orders:() => request("/orders"),
    addOrder:(data) => request("/orders",{method:"POST",body:JSON.stringify(data)}),
    updateOrder:(id,data) => request(`/orders/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
    deleteOrder:(id) => request(`/orders/${id}`,{method:"DELETE"}),

    cart:(userId) => request(`/cart?userId=${encodeURIComponent(userId)}`),
    addCartItem:(data) => request("/cart",{method:"POST",body:JSON.stringify(data)}),
    updateCartItem:(id,data) => request(`/cart/${id}`,{method:"PATCH",body:JSON.stringify(data)}),
    deleteCartItem:(id) => request(`/cart/${id}`,{method:"DELETE"}),

    wishlist:(userId) => request(`/wishlist?userId=${encodeURIComponent(userId)}`),
    addWishlistItem:(data) => request("/wishlist",{method:"POST",body:JSON.stringify(data)}),
    deleteWishlistItem:(id) => request(`/wishlist/${id}`,{method:"DELETE"})
     
}