export default function Header() {
  return (
    <header className="w-full bg-white border-b shadow-sm h-20 flex items-center py-1">
      <div className="flex items-center justify-between w-full px-4">

        {/* LEFT: Logo + App name */}
        <div className="flex items-center gap-3">

          {/* Logo */}
          <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center text-sm font-semibold">
            N1
          </div>

          {/* Tên app */}
          <div className="leading-tight">
            <h1 className="text-base font-semibold">Nhóm 1</h1>
            <p className="text-[12px] text-gray-500">Hệ thống phòng trọ</p>
          </div>
        </div>

        {/* RIGHT: Buttons */}
        <div className="flex items-center gap-3 ">
          <button className="px-5 py-1.5 rounded-full bg-black text-white text-sm hover:opacity-90 transition">
            Đăng nhập
          </button>

          <button className="px-5 py-1.5 rounded-full bg-gray-200 text-sm hover:bg-gray-300 transition">
            Đăng ký
          </button>
        </div>

      </div>
    </header>
  );
}
