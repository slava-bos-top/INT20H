const API_BASE_URL = 'http://localhost:3000';

export const api = {
  importOrders: async (fileAsset: any) => {
    const formData = new FormData();
    
    try {
      const responseFile = await fetch(fileAsset.uri);
      const blob = await responseFile.blob();
      
      formData.append('file', blob, fileAsset.name || 'orders.csv');

      const response = await fetch(`${API_BASE_URL}/orders/import`, {
        method: 'POST',
        body: formData, 
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      return await response.json();
    } catch (error) {
      console.error("Помилка завантаження:", error);
      throw error;
    }
  },

  createManualOrder: async (data: { lat: number; lon: number; subtotal: number }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/manual`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Обов'язково для JSON запитів
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      return await response.json();
    } catch (error) {
      console.error("Помилка при ручному створенні:", error);
      throw error;
    }
  },

  getOrders: async (page = 1) => {
    const response = await fetch(`${API_BASE_URL}/orders?page=${page}&limit=10`);
    return response.json();
  },
};