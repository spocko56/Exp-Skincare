import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  
  // Form State
  const [editingId, setEditingId] = useState(null); // Track if we are editing
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Skincare');
  const [cost, setCost] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  // 1. Load data from local storage on startup
  useEffect(() => {
    const saved = localStorage.getItem('expSkincareData');
    if (saved) {
      setItems(JSON.parse(saved));
    }
    // Simulate splash screen delay
    setTimeout(() => setLoading(false), 2500);
  }, []);

  // 2. Save data whenever items change
  useEffect(() => {
    localStorage.setItem('expSkincareData', JSON.stringify(items));
  }, [items]);

  const handleSave = () => {
    if (!name || !cost) return;

    if (editingId) {
      // UPDATE EXISTING ITEM
      setItems(items.map(item => 
        item.id === editingId 
          ? { ...item, name, category, cost: parseFloat(cost), start, end } 
          : item
      ));
      setEditingId(null);
    } else {
      // CREATE NEW ITEM
      const newItem = {
        id: Date.now(),
        name,
        category,
        cost: parseFloat(cost),
        start,
        end
      };
      setItems([newItem, ...items]);
    }
    
    // Reset Form
    setName('');
    setCost('');
    setStart('');
    setEnd('');
    setCategory('Skincare');
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category);
    setCost(item.cost);
    setStart(item.start);
    setEnd(item.end);
    // Scroll to top to see form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this item?")) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const calculateDays = (start, end) => {
    if (!start) return null;
    const s = new Date(start);
    const e = end ? new Date(end) : new Date();
    const diffTime = Math.abs(e - s);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays;
  };

  if (loading) {
    return (
      <div className="splash">
        <div className="emoji-icon">🧴✨</div>
        <h1>Exp skincare</h1>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 className="title">Exp skincare</h1>

      {/* COMPACT FORM */}
      <div className="input-group">
        <input 
          placeholder="Product Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{flexGrow: 2}} 
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Skincare</option>
          <option>Makeup</option>
          <option>Body/Hair</option>
        </select>
        <input 
          type="number" 
          placeholder="$ Cost" 
          value={cost} 
          onChange={(e) => setCost(e.target.value)} 
          style={{maxWidth: '80px'}}
        />
        <input type="date" className="date-input" value={start} onChange={(e) => setStart(e.target.value)}/>
        <input type="date" className="date-input" value={end} onChange={(e) => setEnd(e.target.value)}/>
        
        <button className="add-btn" onClick={handleSave}>
          {editingId ? "Update Item" : "Add Purchase"}
        </button>
      </div>

      {/* List Section */}
      <div className="list-container">
        {items.map(item => {
          const days = calculateDays(item.start, item.end);
          return (
            <div key={item.id} className="product-card">
              <div className="card-content">
                <div className="product-info">
                  <h3>{item.name}</h3>
                  <span className="tag">{item.category}</span>
                  <div className="dates">
                     {item.start ? `${item.start} ${item.end ? '⮕ ' + item.end : ''}` : 'No date'}
                  </div>
                </div>
                <div className="cost-display">
                  <div>${parseFloat(item.cost).toFixed(2)}</div>
                  {days && (
                    <div className="duration">
                      {days} days <br/>
                      <small>(${(item.cost / days).toFixed(2)}/day)</small>
                    </div>
                  )}
                </div>
              </div>
              
              {/* EDIT / DELETE BUTTONS */}
              <div className="card-actions">
                <button className="icon-btn" onClick={() => handleEdit(item)} title="Edit">
                  ✏️ Edit
                </button>
                <button className="icon-btn" onClick={() => handleDelete(item.id)} title="Delete" style={{color: '#d32f2f'}}>
                  🗑️
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default App;