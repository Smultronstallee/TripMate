import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaRedo } from "react-icons/fa";
import { Link } from "react-router-dom";
import bgLogin from "../../assets/image.png";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex w-full h-full">

      {/* LEFT - IMAGE */}
      <div className="hidden lg:block w-1/2 h-full">
        <img src={bgLogin} alt="Background" className="w-full h-full object-cover" />
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-8 bg-surface overflow-y-auto">

        <div className="
          w-full max-w-md
          p-2
        ">

          <h2 className="text-3xl font-bold text-center text-text-primary">
            Đăng ký
          </h2>

          <p className="text-text-secondary text-center mt-2 mb-6 text-sm">
            Lưu trữ kỉ niệm và lên kế hoạch cho chuyến đi tuyệt vời nhất.
          </p>

          <form className="space-y-4">

            <div>
              <label htmlFor="name" className="block mb-1 text-sm font-medium text-text-secondary">Họ và tên</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                  <FaUser />
                </div>
                <input
                  id="name"
                  placeholder="Nguyễn Văn A"
                  name="name"
                  value={form.name}
                  autoComplete="off"
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-black outline-none text-sm placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:black]" />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block mb-1 text-sm font-medium text-text-secondary">Email</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                  <FaEnvelope />
                </div>
                <input
                  id="email"
                  placeholder="email@example.com"
                  name="email"
                  value={form.email}
                  autoComplete="off"
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-black outline-none text-sm placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:black]" />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-1/2">
                <label htmlFor="password" className="block mb-1 text-sm font-medium text-text-secondary">Mật khẩu</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                    <FaLock />
                  </div>
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    name="password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-black outline-none text-sm placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:black]" />
                </div>
              </div>
              <div className="w-1/2">
                <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-text-secondary">Nhập lại mật khẩu</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                    <FaRedo />
                  </div>
                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-black outline-none text-sm placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:black]" />
                </div>
              </div>
            </div>

            <button className="
              w-full py-3 rounded-xl
              bg-primary text-text-white
              font-semibold
              hover:scale-[1.02]
              transition
            ">
              Đăng ký
            </button>

          </form>

          <div className="flex items-center my-5">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-3 text-xs text-gray-400">
              Hoặc đăng ký với
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <div className="flex justify-center gap-4">
            <button type="button" className="w-14 h-14 flex items-center justify-center bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md hover:border-[#006c49] hover:-translate-y-0.5 focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all duration-200">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
            </button>
            <button type="button" className="w-14 h-14 flex items-center justify-center bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md hover:border-[#006c49] hover:-translate-y-0.5 focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all duration-200">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-6 h-6" />
            </button>
          </div>

          <p className="text-center text-sm mt-6 text-text-secondary">
            Đã có tài khoản?{" "}
            <Link to="/login" className="text-text-secondary font-medium cursor-pointer hover:font-semibold hover:text-text-primary transition">
              Đăng nhập
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}