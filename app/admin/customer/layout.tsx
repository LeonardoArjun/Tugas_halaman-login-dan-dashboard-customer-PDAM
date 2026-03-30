import AdminSidebar from "@/component/adminSidebar";
export const metadata = {
  title: "Customer | PDAM",
  description: "Praktikum SMK Telkom Malang",
};

type PropsLayout = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: PropsLayout) => {
  return (
    <div>
      <AdminSidebar>{children}</AdminSidebar>
    </div>
  );
};

export default RootLayout;
