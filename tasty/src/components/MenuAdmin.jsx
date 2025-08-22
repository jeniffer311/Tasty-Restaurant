import React, { useEffect, useState } from 'react';
import { getAllItems, toggleVisibility } from './menuApi.js';
import './MenuAdmin.css';
import { FaSearch } from 'react-icons/fa';

const MenuAdmin = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newImageFile, setNewImageFile] = useState(null); // ✅ actual file used

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getAllItems()
      .then((data) => setMenuItems(data))
      .catch((error) => console.error('Error fetching items:', error));
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setNewImageFile(null); // reset previous file
  };

  const handleChange = (field, value) => {
    setEditingItem((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    setNewImageFile(e.target.files[0]); // ✅ use this file later
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('name', editingItem.name);
      formData.append('price', editingItem.price);
      formData.append('description', editingItem.description);
      formData.append('category', editingItem.category);
      formData.append('visible', editingItem.visible);

      if (newImageFile) {
        formData.append('image', newImageFile); // ✅ use actual file
      }

      const response = await fetch(`http://localhost:8080/api/menu/${editingItem.id}`, {
        method: 'PUT',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to update item');

      const updated = await response.json();
      setMenuItems((prev) =>
        prev.map((item) => (item.id === editingItem.id ? updated : item))
      );

      setEditingItem(null);
      setNewImageFile(null);
      localStorage.setItem('menuRefreshNeeded', 'true');
    } catch (error) {
      console.error('Failed to save item:', error);
    }
  };

  const handleToggleVisibility = async (item) => {
    const updated = await toggleVisibility(item.id, !item.visible);
    setMenuItems((prev) =>
      prev.map((it) => (it.id === item.id ? updated : it))
    );
    localStorage.setItem('menuRefreshNeeded', 'true');
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const groupedItems = menuItems
    .filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm) ||
        String(item.price).toLowerCase().includes(searchTerm)
    )
    .reduce((acc, item) => {
      acc[item.category] = acc[item.category] || [];
      acc[item.category].push(item);
      return acc;
    }, {});

  return (
    <div className="menus-section">
      <h1 className="menus-title">Admin Panel Menu</h1>

      <div className="searchs-bar">
        <div className="searchs-input-wrapper">
          <FaSearch className="searchs-icon" />
          <input
            type="text"
            placeholder="Search Menu..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {Object.entries(groupedItems).map(([category, items]) => (
        <div key={category} className="menus-category">
          <h4>{category}</h4>
          {items.map((item) => (
<div className="menus-card" key={item.id}>
  <div className="menus-info">
    <h3 className="menus-name">{item.name}</h3>
    <p className="price">₹{item.price}</p>
  </div>
  <div className="menus-buttons">
    <button onClick={() => handleEditClick(item)}>Edit</button>
    <button onClick={() => handleToggleVisibility(item)}>
      {item.visible ? 'Hide' : 'Show'}
    </button>
  </div>
</div>
          ))}
        </div>
      ))}

      {editingItem && (
        <div className="modals-overlay" onClick={() => setEditingItem(null)}>
          <div className="modals-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modals-title">Edit Item</h2>

            {/* Image preview */}
            <img
              src={
                newImageFile
                  ? URL.createObjectURL(newImageFile)
                  : editingItem.imageUrl
              }
              alt="Preview"
              style={{ width: '100px', height: '70px', marginBottom: '10px' }}
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="modals-input"
            />

            <input
              type="text"
              value={editingItem.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Item Name"
              className="modals-input"
            />
            <input
              type="text"
              value={editingItem.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="Item Price"
              className="modals-input"
            />
            <textarea
              value={editingItem.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Item Description"
              className="modals-textarea"
            />
            <div className="modals-buttons">
              <button className="modals-button save" onClick={handleSave}>
                Save
              </button>
              <button
                className="modals-button cancel"
                onClick={() => setEditingItem(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuAdmin;
