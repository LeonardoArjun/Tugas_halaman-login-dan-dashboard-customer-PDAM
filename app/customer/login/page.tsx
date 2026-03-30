"use client";
import Link from "next/link";
import { BASE_API_URL } from "@/global";
import { storeCookie } from "@/lib/client-cookies";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

type responseLogin = {
  success: boolean;
  message: string;
  token?: string;
  role?: string;
};
const LoginPage = () => {
  const [username, setusername] = useState<string>("");
  const [password, usepassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      const url = `${BASE_API_URL}/auth`;
      const payload = JSON.stringify({ username: username, password });
      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          "app-key": "bf8c19c3a6beee1db1cbde1dce894fbf0f963be3",
        },
      });
      const data: responseLogin = response.data;
      if (data.success == true) {
        let role = data.role;
        if (role === `CUSTOMER`) {
          toast(data.message, {
            hideProgressBar: true,
            containerId: `toastLogin`,
            type: "success",
            autoClose: 2000,
          });
          storeCookie("token", data?.token || "");
          storeCookie("role", data?.role || "");
          setTimeout(() => router.replace(`/customer/dashboard`), 1000);
        } else {
          toast("Lo bukan Customer", {
            hideProgressBar: true,
            containerId: `toastLogin`,
            type: "warning",
            autoClose: 2000,
          });
        }
      } else
        toast(data.message, {
          hideProgressBar: true,
          containerId: `toastLogin`,
          type: "warning",
        });
    } catch (error) {
      console.log(error);
      toast(
        `Ikan itu salah
        `,
        {
          hideProgressBar: true,
          containerId: `toastLogin`,
          type: "error",
        },
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ToastContainer containerId={`toastLogin`} />

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Login</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Username</label>
            <input
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Masukkan username"
              onChange={(e) => setusername(e.target.value)}
            />
          </div>

          <div className="mb-5 relative">
            <label className="block text-sm text-gray-600 mb-1">Password</label>
            <input
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan password"
              onChange={(e) => usepassword(e.target.value)}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-sm text-blue-500 cursor-pointer"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <button
            className="w-full bg-blue-500 hover:bg-blue-600 transition text-white py-2 rounded-lg font-medium shadow-sm"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};
export default LoginPage;
