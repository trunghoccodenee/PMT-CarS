import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <a href="#" className="feedback-link">[+] Phản Hồi</a>
        </div>
        
        <div className="footer-content">
          <div className="footer-column">
            <h4 className="column-title">Mua Xe</h4>
            <ul className="footer-links">
              <li><a href="#">Xe Cũ Đang Bán</a></li>
              <li><a href="#">Xe Chính Hãng</a></li>
              <li><a href="#">Ưu Đãi Xe</a></li>
            </ul>
            
            <h4 className="column-title">Nghiên Cứu Xe</h4>
            <ul className="footer-links">
              <li><a href="#">Giá Trị Đổi Xe và Định Giá Xe</a></li>
              <li><a href="#">Dịch Vụ Thuê Xe Theo Tháng</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="column-title">Về Chúng Tôi</h4>
            <ul className="footer-links">
              <li><a href="#">Thông Tin Công Ty</a></li>
              <li><a href="#">Thông Tin Doanh Nghiệp</a></li>
              <li><a href="#">Việc Làm Tại CarS</a></li>
              <li><a href="#">Trở Thành Đại Lý CarS</a></li>
              <li><a href="#">Phòng Báo Chí</a></li>
              <li><a href="#">Sơ Đồ Trang Web</a></li>
              <li><a href="#">Liên Hệ Chúng Tôi</a></li>
              <li><a href="#">Về CarS</a></li>
              <li><a href="#">Không Bán hoặc Chia Sẻ Thông Tin Cá Nhân</a></li>
              <li><a href="#">Giới Hạn Sử Dụng Thông Tin Cá Nhân Nhạy Cảm</a></li>
              <li><a href="#">Nhận Thức Về Gian Lận</a></li>
              <li><a href="#">Quản Lý Cookie</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4 className="column-title">Đối Tác CarS</h4>
            <ul className="footer-links">
              <li><a href="#">Xe Cổ Điển & Xe Tải Đang Bán</a></li>
              <li><a href="#">Xe Máy Đang Bán</a></li>
              <li><a href="#">Xe Du Lịch Đang Bán</a></li>
              <li><a href="#">Xe Cho Người Mua Có Tín Dụng Xấu</a></li>
              <li><a href="#">Tìm Xe Đang Bán Tại Việt Nam</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="app-downloads">
            <div className="app-store">
              <div className="app-icon">
                <i className="fab fa-apple"></i>
              </div>
              <div className="app-text">
                <div className="app-title">Tải xuống từ</div>
                <div className="app-name">App Store</div>
              </div>
            </div>
            
            <div className="google-play">
              <div className="app-icon">
                <i className="fab fa-google-play"></i>
              </div>
              <div className="app-text">
                <div className="app-title">TẢI VỀ</div>
                <div className="app-name">Google Play</div>
              </div>
            </div>
          </div>
          
          <div className="social-media">
            <span className="follow-text">Theo Dõi</span>
            <div className="social-icons">
              <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon">🐦</a>
              <a href="#" className="social-icon">📺</a>
              <a href="#" className="social-icon">📡</a>
            </div>
          </div>
        </div>
        
        <div className="footer-legal">
          <p className="legal-text">
            Bằng cách sử dụng dịch vụ này, bạn chấp nhận các điều khoản của{' '}
            <a href="#">Thỏa Thuận Khách Truy Cập</a> của chúng tôi. <a href="#">Tuyên Bố Bảo Mật</a>.{' '}
            <a href="#">Tuyên Bố Khả Năng Tiếp Cận</a>.
          </p>
          <p className="copyright">
            ©2025 CarS, Inc. Tất Cả Quyền Được Bảo Lưu. "CarS" là thương hiệu đã đăng ký của TPI Holdings, Inc. được sử dụng theo giấy phép độc quyền.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
