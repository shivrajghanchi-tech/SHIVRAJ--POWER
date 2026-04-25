import React, { useState, useEffect } from 'react';

const CRMApp = ({ orders, setOrders }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [inventoryItems, setInventoryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('crm_inventory');
      return (saved && saved !== 'null') ? JSON.parse(saved) : [
        { name: "iPhone 13 Pro Max Battery", sku: "SP-B13-MAX", stock: 45, price: "3,800", status: 'In Stock' },
        { name: "iPhone 12 / 12 Pro Battery", sku: "SP-B12-PRO", stock: 12, price: "3,200", status: 'Low Stock' },
        { name: "iPhone 11 High Capacity", sku: "SP-B11-HC", stock: 8, price: "2,900", status: 'Low Stock' },
        { name: "iPhone X Replacement", sku: "SP-BX-REP", stock: 64, price: "2,500", status: 'In Stock' }
      ];
    } catch (e) { return []; }
  });

  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', sku: '', stock: '', price: '' });
  const [isScanning, setIsScanning] = useState(false);

  const handleScanSuccess = (decodedText) => {
    setIsScanning(false);
    const found = inventoryItems.find(item => item.sku === decodedText || item.name.includes(decodedText));
    if (found) { setSelectedBarcode(found); }
    else { alert(`Product with SKU ${decodedText} not found.`); }
  };

  useEffect(() => {
    let scanner = null;
    if (isScanning && window.Html5QrcodeScanner) {
      const config = { fps: 10, qrbox: { width: 250, height: 250 }, rememberLastUsedCamera: true };
      scanner = new window.Html5QrcodeScanner("reader", config, false);
      scanner.render(handleScanSuccess, (err) => { });
    }
    return () => { if (scanner) scanner.clear().catch(() => { }); };
  }, [isScanning]);

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.sku) return;
    const item = {
      ...newProduct,
      stock: parseInt(newProduct.stock) || 0,
      status: parseInt(newProduct.stock) > 10 ? 'In Stock' : 'Low Stock'
    };
    setInventoryItems([...inventoryItems, item]);
    setNewProduct({ name: '', sku: '', stock: '', price: '' });
    setShowAddProductModal(false);
  };

  useEffect(() => {
    localStorage.setItem('crm_inventory', JSON.stringify(inventoryItems));
  }, [inventoryItems]);

  const [selectedBarcode, setSelectedBarcode] = useState(null);

  const stats = {
    totalSales: "₹1,45,000",
    activeOrders: orders.filter(o => o.status !== 'Delivered').length,
    totalCustomers: 128,
    inventoryStatus: (inventoryItems && inventoryItems.length > 0)
      ? `${Math.round((inventoryItems.filter(i => i.status === 'In Stock').length / inventoryItems.length) * 100)}% Optimal`
      : "No Data"
  };

  return (
    <div className="crm-container">
      <aside className="crm-sidebar glass">
        <div className="crm-logo"><span className="gold-text">SHIVRAJ</span> CRM</div>
        <nav className="crm-nav">
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>Orders</button>
          <button className={activeTab === 'inventory' ? 'active' : ''} onClick={() => setActiveTab('inventory')}>Inventory</button>
        </nav>
      </aside>

      <main className="crm-content">
        <header className="crm-header">
          <div className="search-bar glass"><input type="text" placeholder="Search orders..." /></div>
          <div className="user-info"><span>Admin</span><div className="avatar">S</div></div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="dashboard-view fade-in">
            <h1 className="view-title">Command Center</h1>
            <div className="stats-grid">
              <div className="stat-card glass"><span className="stat-label">Active Orders</span><h2 className="stat-value">{stats.activeOrders}</h2></div>
              <div className="stat-card glass"><span className="stat-label">Inventory Status</span><h2 className="stat-value">{stats.inventoryStatus}</h2></div>
            </div>
            <div className="recent-orders-section glass">
              <h3>Recent Transactions</h3>
              <table className="crm-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>{order.id}</td><td>{order.customer || 'Store Customer'}</td>
                      <td><span className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</span></td>
                      <td>₹{order.total.toLocaleString()}</td>
                      <td><button className="action-btn" onClick={() => setSelectedOrder(order)}>View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-view fade-in">
            <h1 className="view-title">Order Management</h1>
            <div className="orders-list-container glass">
              <table className="crm-table">
                <thead><tr><th>ID</th><th>Customer</th><th>Status</th><th>Total</th><th>Actions</th></tr></thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>{order.id}</td><td>{order.customer || 'Store Customer'}</td>
                      <td>
                        <select className={`status-select ${order.status.toLowerCase()}`} value={order.status} onChange={(e) => {
                          const newOrders = orders.map(o => o.id === order.id ? { ...o, status: e.target.value } : o);
                          setOrders(newOrders);
                        }}>
                          <option>Processing</option><option>Shipping</option><option>Delivered</option>
                        </select>
                      </td>
                      <td>₹{order.total.toLocaleString()}</td>
                      <td><button className="action-btn" onClick={() => setSelectedOrder(order)}>Details</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="inventory-view fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
              <h1 className="view-title">Inventory</h1>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn-secondary" onClick={() => setIsScanning(true)}>Scan</button>
                <button className="btn-primary" onClick={() => setShowAddProductModal(true)}>+ Add</button>
              </div>
            </div>
            <div className="glass-card table-container">
              <table className="crm-table">
                <thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead>
                <tbody>
                  {inventoryItems.map((prod, idx) => (
                    <tr key={idx}>
                      <td>{prod.name}</td><td>{prod.sku}</td><td>{prod.stock}</td><td>₹{prod.price}</td>
                      <td><span className={`status-pill ${prod.status === 'In Stock' ? 'delivered' : 'processing'}`}>{prod.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content glass" onClick={e => e.stopPropagation()}>
            <div className="view-toggle-btns no-print">
              <button className={!selectedOrder.printMode || selectedOrder.printMode === 'label' ? 'active' : ''} onClick={() => setSelectedOrder({ ...selectedOrder, printMode: 'label' })}>Label</button>
              <button className={selectedOrder.printMode === 'bill' ? 'active' : ''} onClick={() => setSelectedOrder({ ...selectedOrder, printMode: 'bill' })}>Bill</button>
            </div>
            <div className="print-area" style={{ background: '#fff', color: '#000', padding: '20px', borderRadius: '12px' }}>
              {selectedOrder.printMode === 'bill' ? (
                <div>
                  <h2 style={{ color: '#D4AF37' }}>SHIVRAJ POWER BILL</h2>
                  <p>Order: {selectedOrder.id}</p>
                  <p>Customer: {selectedOrder.customer || 'Store Customer'}</p>
                  <hr />
                  {selectedOrder.items.map((it, i) => <p key={i}>{it.title} - ₹{it.price}</p>)}
                  <h3>Total: ₹{selectedOrder.total}</h3>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <h2 style={{ color: '#D4AF37' }}>SHIVRAJ POWER</h2>
                  <p>SHIPPING LABEL</p>
                  <div style={{ height: '40px', background: '#000', margin: '10px 0' }}></div>
                  <p>To: {selectedOrder.customer || 'Store Customer'}</p>
                  <p>AWB: {selectedOrder.id.replace('#', '')}5958</p>
                </div>
              )}
            </div>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <button className="btn-primary" onClick={() => window.print()}>Print</button>
              <button className="btn-secondary" onClick={() => setSelectedOrder(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .crm-container { display: flex; min-height: 100vh; background: #0a0a0a; color: #fff; font-family: 'Inter', sans-serif; }
        .crm-sidebar { width: 200px; border-right: 1px solid rgba(255,255,255,0.1); padding: 30px 20px; background: #111; }
        .crm-logo { font-size: 1rem; font-weight: 800; letter-spacing: 2px; margin-bottom: 40px; text-align: center; }
        .crm-nav { display: flex; flex-direction: column; gap: 8px; }
        .crm-nav button { background: transparent; border: none; color: #888; padding: 12px 15px; border-radius: 10px; cursor: pointer; text-align: left; }
        .crm-nav button.active { background: #D4AF37; color: #000; font-weight: 700; }
        .crm-content { flex: 1; padding: 30px; }
        .crm-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
        .stat-card { padding: 25px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.02); }
        .crm-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .crm-table th { text-align: left; padding: 15px; color: #888; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .crm-table td { padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .status-pill { padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 700; }
        .status-pill.processing { background: rgba(212,175,55,0.1); color: #D4AF37; }
        .status-pill.delivered { background: rgba(46,204,113,0.1); color: #2ecc71; }
        .status-pill.shipping { background: rgba(52,152,219,0.1); color: #3498db; }
        .btn-primary { background: #D4AF37; color: #000; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
        .btn-secondary { background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); padding: 10px 20px; border-radius: 8px; cursor: pointer; }
        .action-btn { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; padding: 5px 12px; border-radius: 6px; cursor: pointer; }
        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; }
        .modal-content { width: 100%; max-width: 500px; padding: 30px; border-radius: 20px; background: #111; }
        .glass { background: rgba(255,255,255,0.02); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }
        .gold-text { color: #D4AF37; }
        .view-toggle-btns { display: flex; gap: 5px; margin-bottom: 15px; }
        .view-toggle-btns button { flex: 1; padding: 8px; border-radius: 4px; background: #222; color: #888; border: none; cursor: pointer; }
        .view-toggle-btns button.active { background: #D4AF37; color: #000; }
        .fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @media print { .no-print { display: none !important; } .modal-overlay { background: #fff !important; position: absolute; } .modal-content { box-shadow: none; border: none; } }
      `}} />
    </div>
  );
};

export default CRMApp;
