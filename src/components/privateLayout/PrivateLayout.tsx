import { Outlet } from "react-router-dom";
import { SideNavbar } from "../sideNavbar/SideNavbar";
export const PrivateLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SideNavbar />
      <main style={{ flex: 1, margin: "2rem 4rem", overflow: "hidden" }}>
        <Outlet />
      </main>
    </div>
  );
};
