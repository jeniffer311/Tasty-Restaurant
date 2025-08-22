
// Get visible items only (for Menu.jsx)
export async function getVisibleItems() {
  const res = await fetch("http://localhost:8080/api/menu");
  if (!res.ok) throw new Error("Failed to fetch menu");

  const data = await res.json();
  return data.filter(item => item.visible); // Only return visible items
}


// src/components/menuApi.js
export async function getAllItems() {
  const res = await fetch("http://localhost:8080/api/menu");
  if (!res.ok) throw new Error("Failed to fetch menu");
  return res.json();
}

export async function addMenuItem(item) {
  const res = await fetch("http://localhost:8080/api/menu", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  });

  if (!res.ok) throw new Error("Failed to add item");
  return res.json();
}

export function toggleVisibility(id, visible) {
  return fetch(`http://localhost:8080/api/menu/${id}/visibility`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ visible }),
  }).then((res) => {
    if (!res.ok) throw new Error("Failed to toggle visibility");
    return res.json();
  });
}

// Add this to your menuApi.js along with the other exports

export const updateItem = async (id, item) => {
  const formData = new FormData();
  formData.append('name', item.name);
  formData.append('price', item.price);
  formData.append('description', item.description);
  formData.append('category', item.category);
  formData.append('visible', item.visible);
  if (item.image instanceof File) {
    formData.append('image', item.image); // new image file
  }

  const response = await fetch(`http://localhost:8080/api/menu/${id}`, {
    method: 'PUT',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to update item');
  }

  return response.json();
};
