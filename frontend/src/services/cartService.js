import api from "../api/axios";

export const cartService = {
  getCart: async () => {
    const response = await api.get("/cart");
    return response.data;
  },

  syncCart: async (items) => {
    const response = await api.post("/cart/sync", { items });
    return response.data;
  },
};

export default cartService;
