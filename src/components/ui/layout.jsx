import { Outlet } from "react-router-dom";
import FooterCom from "./footer";
import Navbar from "./navbar";

function LayoutCom() {
  return (
    <>
      <div className=" flex flex-col">
        <Navbar />

        <main className="p-5">
          
          <Outlet />
        </main>

        <FooterCom />
      </div>
    </>
  );
}
export default LayoutCom
