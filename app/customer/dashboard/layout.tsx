import UserSidebar from "@/component/userSidebar";
export const metadata = {
  title: "Login | Fooder",
  description: "Praktikum SMK Telkom Malang",
};

type PropsLayout = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: PropsLayout) => {
  return <UserSidebar>{children}</UserSidebar>;
};

export default RootLayout;
