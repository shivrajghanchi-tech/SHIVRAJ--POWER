import React, { useState, useEffect } from 'react';

const DeliveryApp = ({ orders, setOrders }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [deliveryBoy, setDeliveryBoy] = useState({ name: 'Rahul Sharma', id: 'DB-402', rating: 4.8, earnings: 1250 });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [podStatus, setPodStatus] = useState(null); // 'success'
  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'completed'

  const updateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    setOrders(updated);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const handleScanSuccess = (decodedText) => {
    setIsScanning(false);
    if (selectedOrder && (selectedOrder.id.includes(decodedText) || decodedText.includes(selectedOrder.id.replace('#', '')))) {
      setPodStatus('success');
      setTimeout(() => {
        updateOrderStatus(selectedOrder.id, 'Delivered');
        setPodStatus(null);
        setSelectedOrder(null);
      }, 1500);
    } else {
      alert("Invalid Barcode! Please scan the label on the correct package.");
    }
  };

  useEffect(() => {
    let scanner = null;
    if (isScanning && window.Html5QrcodeScanner) {
      const config = { fps: 15, qrbox: { width: 250, height: 250 } };
      scanner = new window.Html5QrcodeScanner("reader", config, false);
      scanner.render(handleScanSuccess, (err) => {});
    }
    return () => { if (scanner) scanner.clear().catch(() => {}); };
  }, [isScanning]);

  const deliveryOrders = orders.filter(o => o.status === 'Shipping' || o.status === 'Out for Delivery' || o.status === 'Delivered');

  const stats = {
    todayDeliveries: deliveryOrders.filter(o => o.status === 'Delivered').length,
    pending: deliveryOrders.filter(o => o.status !== 'Delivered').length,
    earnings: deliveryOrders.filter(o => o.status === 'Delivered').length * 40
  };

  if (!isLoggedIn) {
    return (
      <div className="login-screen-delivery fade-in">
        <div className="login-card-delivery glass">
          <h1>SHIVRAJ <span className="gold-text">PARTNER</span></h1>
          <button className="btn-primary-delivery" onClick={() => setIsLoggedIn(true)}>Go Online</button>
        </div>
      </div>
    );
  }

  return (
    <div className="delivery-app">
      <header className="app-header-delivery glass">
        <div className="user-profile-delivery">
          <div className="avatar-delivery">RS</div>
          <div><h3>{deliveryBoy.name}</h3><span>{deliveryBoy.id}</span></div>
        </div>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </header>

      <main className="app-content-delivery">
        <div className="dashboard-summary-delivery glass">
          <div className="stat-item"><span>{stats.todayDeliveries}</span><p>Done</p></div>
          <div className="stat-item"><span>{stats.pending}</span><p>Pending</p></div>
          <div className="stat-item"><span className="gold-text">₹{stats.earnings}</span><p>Earned</p></div>
        </div>

        <div className="tabs-nav-delivery">
          <button className={activeTab === 'active' ? 'active' : ''} onClick={() => setActiveTab('active')}>Active</button>
          <button className={activeTab === 'completed' ? 'active' : ''} onClick={() => setActiveTab('completed')}>History</button>
        </div>

        <div className="order-list-delivery">
          {deliveryOrders.filter(o => activeTab === 'active' ? o.status !== 'Delivered' : o.status === 'Delivered').map(order => (
            <div key={order.id} className="order-card-delivery glass" onClick={() => setSelectedOrder(order)}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <span className="order-id">{order.id}</span>
                <span className={`status-pill ${order.status.toLowerCase().replace(/ /g, '-')}`}>{order.status}</span>
              </div>
              <h4>{order.customer || 'Store Customer'}</h4>
            </div>
          ))}
        </div>
      </main>

      {selectedOrder && (
        <div className="detail-overlay-delivery" onClick={() => setSelectedOrder(null)}>
          <div className="detail-content-delivery glass" onClick={e => e.stopPropagation()}>
            <h2>{selectedOrder.id}</h2>
            <p>{selectedOrder.customer || 'Store Customer'}</p>
            <div className="detail-actions-delivery">
              {selectedOrder.status === 'Shipping' && (
                <button className="action-btn pickup" onClick={() => updateOrderStatus(selectedOrder.id, 'Out for Delivery')}>Pick Up</button>
              )}
              {selectedOrder.status === 'Out for Delivery' && (
                <button className="action-btn deliver" onClick={() => setIsScanning(true)}>Scan to Deliver</button>
              )}
              {selectedOrder.status === 'Delivered' && <div className="completed-tag">Delivered</div>}
            </div>
          </div>
        </div>
      )}

      {isScanning && (
        <div className="scanner-overlay">
          <div className="scanner-container glass">
            <h3>Scan Label</h3>
            <div id="reader"></div>
            <button onClick={() => setIsScanning(false)}>Cancel</button>
          </div>
        </div>
      )}

      {podStatus === 'success' && (
        <div className="pod-success-overlay">
          <div className="success-card-delivery glass"><h2>Verified!</h2></div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .delivery-app { background: #000; color: #fff; min-height: 100vh; font-family: 'Inter', sans-serif; }
        .login-screen-delivery { height: 100vh; display: flex; align-items: center; justify-content: center; background: #050505; }
        .login-card-delivery { padding: 40px; border-radius: 30px; text-align: center; }
        .app-header-delivery { padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
        .user-profile-delivery { display: flex; align-items: center; gap: 10px; }
        .avatar-delivery { width: 40px; height: 40px; background: #D4AF37; color: #000; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: 800; }
        .dashboard-summary-delivery { margin: 20px; padding: 20px; border-radius: 20px; display: flex; justify-content: space-around; }
        .tabs-nav-delivery { display: flex; padding: 0 20px; gap: 10px; margin-bottom: 20px; }
        .tabs-nav-delivery button { flex: 1; padding: 12px; border-radius: 12px; background: #222; color: #888; border: none; }
        .tabs-nav-delivery button.active { background: #D4AF37; color: #000; }
        .order-list-delivery { padding: 0 20px; display: flex; flex-direction: column; gap: 15px; }
        .order-card-delivery { padding: 15px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); }
        .order-id { color: #D4AF37; font-weight: 800; }
        .status-pill { font-size: 0.6rem; padding: 3px 8px; border-radius: 5px; background: #333; }
        .status-pill.delivered { background: #2ecc71; }
        .status-pill.shipping { background: #3498db; }
        .detail-overlay-delivery { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; align-items: flex-end; }
        .detail-content-delivery { width: 100%; padding: 30px 20px; border-radius: 30px 30px 0 0; }
        .action-btn { width: 100%; padding: 15px; border-radius: 15px; border: none; font-weight: 800; margin-top: 20px; }
        .action-btn.pickup { background: #3498db; color: #fff; }
        .action-btn.deliver { background: #D4AF37; color: #000; }
        .glass { background: rgba(255,255,255,0.02); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }
        .gold-text { color: #D4AF37; }
        .btn-primary-delivery { padding: 15px 30px; border-radius: 15px; background: #D4AF37; color: #000; border: none; font-weight: 800; cursor: pointer; margin-top: 20px; }
      `}} />
    </div>
  );
};

export default DeliveryApp;
