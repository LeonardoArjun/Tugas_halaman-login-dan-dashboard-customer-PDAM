import GetMeApi from "@/services/getMe";
import { redirect } from "next/navigation";
``;
const dashboardPage = async () => {
  let nama = "";
  let role = "";
  const response = await GetMeApi();
  if (!response.status) {
    redirect("/admin/login");
  } else {
    nama = response.data?.name || "";
    role = response.data?.user?.role || "";
  }
  console.log(response);
  return (
    <div className=" container">
      <div className="">
        <div className="border border-gray-500 rounded-md p-2 ">
          {" "}
          <div>Admin</div>
          <div>{nama}</div>
          <div>{role}</div>
          <div>Telah datang</div>
        </div>
      </div>
    </div>
  );
};

export default dashboardPage;
