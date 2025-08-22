import React, { useRef, useState, useEffect } from 'react';
import './Menu.css';
import { FaSearch } from 'react-icons/fa';
import { getVisibleItems } from './menuApi';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchItem, setSearchItem] = useState('');

 const groupByCategory = (items) => {
  return items.reduce((acc, item) => {
    const cat = item.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});
};


  const [menuData, setMenuData] = useState({});
  const sectionRefs = useRef({});
useEffect(() => {
  const fetchData = async () => {
    const allItems = await getVisibleItems(); 
    setMenuItems(allItems); 
    const groupedData = groupByCategory(allItems);
    setMenuData(groupedData);
  };

  fetchData();

  const interval = setInterval(() => {
    if (localStorage.getItem('menuRefreshNeeded') === 'true') {
      fetchData();
      localStorage.removeItem('menuRefreshNeeded');
    }
  }, 1000);

  return () => clearInterval(interval);
}, []);



  const scrollToSection = (category) => {
    sectionRefs.current[category]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filterItems = (items) =>
    items.filter((item) =>
      item.name.toLowerCase().includes(searchItem.toLowerCase())
    );

  const handleSearchChange = (e) => {
    setSearchItem(e.target.value.toLowerCase());
  };
  useEffect(() => {
  Object.keys(menuData).forEach((category) => {
    if (!sectionRefs.current[category]) {
      sectionRefs.current[category] = React.createRef();
    }
  });
}, [menuData]);
  return (
    <section className="menu-section" id="menu">
      <h1 className="menu-title">OUR MENU</h1>

      <div className="menu-buttons">
        {Object.keys(menuData).map((category) => (
          <button key={category} onClick={() => scrollToSection(category)}>
            {category}
          </button>
        ))}
      </div>

      <div className="search-bar">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search Menu..."
            value={searchItem}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {searchItem.trim() ? (
        <div className="menu-list">
          {filterItems(menuItems).map((item) => (
            <div
              className="menu-card"
              key={item.id}
              onClick={() => setSelectedItem(item)}
            >
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
            </div>
          ))}
          {filterItems(menuItems).length === 0 && (
            <p className="no-results">No items found.</p>
          )}
        </div>
      ) : (
        <>
          {Object.entries(menuData).map(([category, items]) => (
            <div className="menu-list" ref={sectionRefs.current[category]} key={category}>
              <h4>{category}</h4>
              {items.map((item,index) => (
                
                  <div key={item.name + index}className="menu-card"
                  onClick={() => setSelectedItem(item)}>
                     <h3>{item.name}</h3>
                  <p className="price">₹{item.price}</p>
                  </div>
              ))}
            </div>
          ))}
        </>
      )}

      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {selectedItem.imageUrl ? (
  <img
    src={selectedItem.imageUrl}
    alt={selectedItem.name}
    style={{ width: "150px", height: "150px", objectFit: "cover" }}
  />
) : (
  <p>No image available</p>
)}

            <h2>{selectedItem.name}</h2>
            <p>₹{selectedItem.price}</p>
            <p className="description">{selectedItem.description}</p>
            <button onClick={() => setSelectedItem(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Menu;
