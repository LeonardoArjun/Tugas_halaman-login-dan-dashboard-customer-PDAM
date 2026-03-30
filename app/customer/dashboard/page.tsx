import GetMeApi from "@/services/UgetMe";
import { redirect } from "next/navigation";
``;
const dashboardPage = async () => {
  let nama = "";
  let role = "";
  const response = await GetMeApi();
  if (!response.status) {
    redirect("/customer/login");
  } else {
    nama = response.data?.name || "";
    role = response.data?.user?.role || "";
  }
  console.log(response);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Halo, {nama}</h1>
          <p className="text-gray-500 mt-1">
            Selamat datang kembali di dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow-sm p-5 border">
            <p className="text-sm text-gray-500">Role</p>
            <h2 className="text-lg font-semibold text-gray-800 mt-1">{role}</h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border">
            <p className="text-sm text-gray-500">Tagihan</p>
            <h2 className="text-lg font-semibold  mt-1">Rp.0</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default dashboardPage;
