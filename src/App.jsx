import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/ui/sidebar";
import Header from "./components/Header";


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="h-screen flex flex-col bg-white">

      {/* Header trên cùng */}
      <Header />

      {/* Body: Sidebar + Nội dung */}
      <div className="flex flex-1">
        
        {/* Sidebar cố định bên trái */}
        <Sidebar />

        {/* Nội dung */}
        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<div>Trang chủ</div>} />
            <Route path="/account" element={<div>Quản lý tài khoản</div>} />
            <Route path="/building" element={<div>Toà nhà</div>} />
            <Route path="/rooms" element={<div>Phòng</div>} />
            <Route path="/invoice" element={<div>Hoá đơn</div>} />
            <Route path="/contract" element={<div>Hợp đồng</div>} />
            <Route path="/incident" element={<div>Sự cố</div>} />
          </Routes>
        </main>

      </div>
    </div>
  )
}

export default App
