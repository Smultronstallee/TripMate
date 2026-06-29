import React, { useState } from "react";
import { FaLock, FaRedo } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import bgLogin from "../../assets/image.png";

export default function ResetPasswordPage() {
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Thêm logic xử lý đặt lại mật khẩu ở đây
    console.log("Đặt lại mật khẩu với:", form);
  };

  return (
    <div className="flex w-full h-full">
      {/* LEFT - IMAGE */}
      <div className="hidden lg:block w-1/2 h-full">
        <img src={bgLogin} alt="Background" className="w-full h-full object-cover" />
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-8 bg-surface overflow-y-auto">
        <div className="w-full max-w-md p-2">
          <h2 className="text-3xl font-bold text-center text-text-primary">
            Đặt lại mật khẩu
          </h2>

          <p className="text-text-secondary text-center mt-2 mb-6 text-sm">
            Nhập mật khẩu mới của bạn ở bên dưới.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="password" className="block mb-1 text-sm font-medium text-text-secondary">Mật khẩu mới</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                  <FaLock />
                </div>
                <input
                  id="password"
                  placeholder="••••••••"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white outline-none text-sm text-text-primary placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:theme(colors.text-primary)]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-text-secondary">Nhập lại mật khẩu</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">
                  <FaRedo />
                </div>
                <input
                  id="confirmPassword"
                  placeholder="••••••••"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white outline-none text-sm text-text-primary placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:theme(colors.text-primary)]"
                />
              </div>
            </div>

            <button className="
              w-full py-3 rounded-xl
              bg-primary text-text-white
              font-semibold
              hover:scale-[1.02]
              transition
            ">
              Đặt lại mật khẩu
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-text-secondary">
            <Link to="/login" className="font-medium cursor-pointer hover: inline-flex items-center gap-1">
              <IoArrowBack />
              Quay lại
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}