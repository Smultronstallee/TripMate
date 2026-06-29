import React, { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import bgLogin from "../../assets/image.png";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Thêm logic xử lý quên mật khẩu ở đây
    console.log("Yêu cầu đặt lại mật khẩu cho email:", email);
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
            Quên mật khẩu
          </h2>

          <p className="text-text-secondary text-center mt-2 mb-6 text-sm">
            Đừng lo lắng! Nhập email của bạn và chúng tôi sẽ gửi cho bạn một liên kết để đặt lại mật khẩu.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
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
                  type="email"
                  value={email}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-black outline-none text-sm placeholder:text-text-secondary placeholder:opacity-70 hover:placeholder:text-text-primary hover:border-primary focus:border-primary transition [box-shadow:0_0_0_30px_white_inset] [-webkit-text-fill-color:black]"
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
              Gửi liên kết đặt lại
            </button>
          </form>

          <p className="text-center text-sm mt-6 text-text-secondary">
            <Link to="/login" className="font-medium cursor-pointer hover: inline-flex items-center gap-1">
              <IoArrowBack />
              Quay lại Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}