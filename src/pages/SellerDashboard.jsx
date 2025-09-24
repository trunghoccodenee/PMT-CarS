import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './SellerDashboard.css';

const SellerDashboard = () => {
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState({
    totalListings: 0,
    activeListings: 0,
    totalViews: 0,
    totalContacts: 0
  });

  // Load listings from localStorage (simulate database)
  useEffect(() => {
    const savedListings = localStorage.getItem('carListings');
    if (savedListings) {
      const parsedListings = JSON.parse(savedListings);
      setListings(parsedListings);
      
      // Calculate stats
      setStats({
        totalListings: parsedListings.length,
        activeListings: parsedListings.filter(listing => listing.status === 'active').length,
        totalViews: parsedListings.reduce((sum, listing) => sum + (listing.views || 0), 0),
        totalContacts: parsedListings.reduce((sum, listing) => sum + (listing.contacts || 0), 0)
      });
    }
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'active': { text: 'Đang bán', class: 'status-active' },
      'sold': { text: 'Đã bán', class: 'status-sold' },
      'pending': { text: 'Chờ duyệt', class: 'status-pending' },
      'expired': { text: 'Hết hạn', class: 'status-expired' }
    };
    
    const config = statusConfig[status] || statusConfig['pending'];
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const handleEditListing = (listingId) => {
    // Navigate to edit form
    console.log('Edit listing:', listingId);
  };

  const handleDeleteListing = (listingId) => {
    if (window.confirm('Bạn có chắc muốn xóa tin đăng này?')) {
      const updatedListings = listings.filter(listing => listing.id !== listingId);
      setListings(updatedListings);
      localStorage.setItem('carListings', JSON.stringify(updatedListings));
      
      // Update stats
      setStats(prev => ({
        ...prev,
        totalListings: updatedListings.length,
        activeListings: updatedListings.filter(listing => listing.status === 'active').length
      }));
    }
  };

  const handleRenewListing = (listingId) => {
    const updatedListings = listings.map(listing => 
      listing.id === listingId 
        ? { ...listing, status: 'active', renewedAt: new Date().toISOString() }
        : listing
    );
    setListings(updatedListings);
    localStorage.setItem('carListings', JSON.stringify(updatedListings));
    alert('Tin đăng đã được gia hạn thành công!');
  };

  return (
    <div className="seller-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Dashboard Bán Xe</h1>
          <p>Quản lý tin đăng bán xe của bạn</p>
          <Link to="/sell-my-car" className="new-listing-btn">
            + Đăng Tin Mới
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.totalListings}</h3>
              <p>Tổng tin đăng</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.activeListings}</h3>
              <p>Đang bán</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">👁️</div>
            <div className="stat-content">
              <h3>{stats.totalViews}</h3>
              <p>Lượt xem</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📞</div>
            <div className="stat-content">
              <h3>{stats.totalContacts}</h3>
              <p>Liên hệ</p>
            </div>
          </div>
        </div>

        {/* Listings Table */}
        <div className="listings-section">
          <div className="section-header">
            <h2>Tin Đăng Của Bạn</h2>
            <div className="filter-tabs">
              <button className="filter-tab active">Tất cả</button>
              <button className="filter-tab">Đang bán</button>
              <button className="filter-tab">Đã bán</button>
            </div>
          </div>

          {listings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🚗</div>
              <h3>Chưa có tin đăng nào</h3>
              <p>Bắt đầu bán xe bằng cách tạo tin đăng đầu tiên của bạn</p>
              <Link to="/sell-my-car" className="cta-btn">
                Đăng Tin Bán Xe
              </Link>
            </div>
          ) : (
            <div className="listings-grid">
              {listings.map((listing) => (
                <div key={listing.id} className="listing-card">
                  <div className="listing-image">
                    {listing.images && listing.images.length > 0 ? (
                      <img 
                        src={URL.createObjectURL(listing.images[0])} 
                        alt={listing.make + ' ' + listing.model}
                      />
                    ) : (
                      <div className="no-image">🚗</div>
                    )}
                    {getStatusBadge(listing.status)}
                  </div>
                  
                  <div className="listing-content">
                    <h3>{listing.year} {listing.make} {listing.model}</h3>
                    <p className="listing-specs">
                      {listing.mileage} km • {listing.fuelType} • {listing.transmission}
                    </p>
                    <p className="listing-location">📍 {listing.location}</p>
                    <div className="listing-price">{formatPrice(listing.price)}</div>
                    
                    <div className="listing-stats">
                      <span>👁️ {listing.views || 0} lượt xem</span>
                      <span>📞 {listing.contacts || 0} liên hệ</span>
                    </div>
                    
                    <div className="listing-actions">
                      <button 
                        className="action-btn edit-btn"
                        onClick={() => handleEditListing(listing.id)}
                      >
                        ✏️ Chỉnh sửa
                      </button>
                      
                      {listing.status === 'expired' && (
                        <button 
                          className="action-btn renew-btn"
                          onClick={() => handleRenewListing(listing.id)}
                        >
                          🔄 Gia hạn
                        </button>
                      )}
                      
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => handleDeleteListing(listing.id)}
                      >
                        🗑️ Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Thao Tác Nhanh</h2>
          <div className="actions-grid">
            <Link to="/sell-my-car" className="action-card">
              <div className="action-icon">➕</div>
              <h3>Đăng Tin Mới</h3>
              <p>Tạo tin đăng bán xe mới</p>
            </Link>
            
            <div className="action-card">
              <div className="action-icon">📊</div>
              <h3>Thống Kê</h3>
              <p>Xem báo cáo hiệu quả</p>
            </div>
            
            <div className="action-card">
              <div className="action-icon">💬</div>
              <h3>Tin Nhắn</h3>
              <p>Quản lý liên hệ từ người mua</p>
            </div>
            
            <div className="action-card">
              <div className="action-icon">⚙️</div>
              <h3>Cài Đặt</h3>
              <p>Tùy chỉnh thông báo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
