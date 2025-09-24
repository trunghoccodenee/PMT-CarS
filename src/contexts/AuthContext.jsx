import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Tài khoản admin duy nhất
const ADMIN_ACCOUNT = {
  id: 1,
  email: 'admin@cars.com',
  password: 'admin123',
  name: 'Admin CarS',
  role: 'admin',
  createdAt: new Date().toISOString()
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([ADMIN_ACCOUNT]); // Danh sách tất cả user
  const [loading, setLoading] = useState(true);

  // Load user từ localStorage khi app khởi động
  useEffect(() => {
    const savedUser = localStorage.getItem('autohunt_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Lưu user vào localStorage
  const saveUserToStorage = (userData) => {
    localStorage.setItem('autohunt_user', JSON.stringify(userData));
  };

  // Xóa user khỏi localStorage
  const removeUserFromStorage = () => {
    localStorage.removeItem('autohunt_user');
  };

  // Đăng nhập
  const login = async (email, password) => {
    setLoading(true);
    
    // Tìm user trong danh sách
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role,
        loginTime: new Date().toISOString()
      };
      
      setUser(userData);
      saveUserToStorage(userData);
      setLoading(false);
      return { success: true, user: userData };
    } else {
      setLoading(false);
      return { success: false, error: 'Email hoặc mật khẩu không đúng' };
    }
  };

  // Đăng ký
  const register = async (email, password, name) => {
    setLoading(true);
    
    // Kiểm tra email đã tồn tại chưa
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      setLoading(false);
      return { success: false, error: 'Email này đã được sử dụng' };
    }

    // Tạo user mới
    const newUser = {
      id: Date.now(), // Simple ID generation
      email: email,
      password: password,
      name: name,
      role: 'user', // Mặc định là user thường
      createdAt: new Date().toISOString()
    };

    // Thêm user mới vào danh sách
    setUsers(prev => [...prev, newUser]);
    
    // Tự động đăng nhập sau khi đăng ký
    const userData = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      loginTime: new Date().toISOString()
    };
    
    setUser(userData);
    saveUserToStorage(userData);
    setLoading(false);
    
    return { success: true, user: userData };
  };

  // Đăng xuất
  const logout = () => {
    setUser(null);
    removeUserFromStorage();
  };

  // Kiểm tra quyền admin
  const isAdmin = () => {
    return user && user.role === 'admin';
  };

  // Lấy thông tin user hiện tại
  const getCurrentUser = () => {
    return user;
  };

  // Lấy danh sách tất cả user (chỉ admin)
  const getAllUsers = () => {
    if (isAdmin()) {
      return users.map(u => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role,
        createdAt: u.createdAt
      }));
    }
    return [];
  };

  const value = {
    user,
    users,
    loading,
    login,
    register,
    logout,
    isAdmin,
    getCurrentUser,
    getAllUsers
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };