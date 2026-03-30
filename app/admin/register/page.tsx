"use client";
import Link from "next/link";
import { BASE_API_URL } from "@/global";
import { storeCookie } from "@/lib/client-cookies";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

type responseRegister = {
  success: boolean;
  message: string;
  token?: string;
  role?: string;
};

const RegisterPage = () => {
  const [username, setusername] = useState<string>("");
  const [password, usepassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BASE_API_URL}/admins`;
    const payload = JSON.stringify({ username, password, phone, name });
    try {
      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          "app-key": "bf8c19c3a6beee1db1cbde1dce894fbf0f963be3",
        },
      });
      const data = response.data;

      if (data.success) {
        toast(data.message, {
          hideProgressBar: true,
          containerId: `toastRegister`,
          type: "success",
          autoClose: 2000,
        });
        setTimeout(() => router.replace("/admin/dashboard"), 1000);
      } else {
        toast(data.message, {
          hideProgressBar: true,
          containerId: `toastRegister`,
          type: "warning",
        });
      }
    } catch (error) {
      toast("Nulis apa kao", {
        hideProgressBar: true,
        containerId: `toastRegister`,
        type: "warning",
        autoClose: 2000,
      });
    }
  };

  return (
    <div className=" flex items-center justify-center min-h-screen bg-gray-100">
      <ToastContainer containerId={`toastRegister`} />
      <div className="w-3/6 p-8 bg-white rounded shadow-md ">
        <h1 className="text-2xl font-bold mb-4 ">Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="username">
              Username
            </label>
            <input
              onChange={(e) => setusername(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              type="text"
              id="username"
              name="username"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              onChange={(e) => usepassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              type="password"
              id="password"
              name="password"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="name">
              name
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              type="text"
              id="name"
              name="name"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="number">
              Phone
            </label>
            <input
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              type="text"
              id="name"
              name="name"
            />
          </div>
          <button
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            type="submit"
          >
            Register
          </button>
        </form>
        <div className=" mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/admin/login" className="text-blue-500 hover:underline">
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
