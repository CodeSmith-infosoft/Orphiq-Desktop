import Header from "./Header";
import SideBar from "./SideBar";

const Layout = ({ children }) => {
  const token = localStorage.getItem("token");
  return (
    <>
      {token && (
        <div className="ml-25">
          <Header />
        </div>
      )}
      <div className={`${token ? "ml-25" : "ml-0"}`}>{children}</div>
      {token && (
        <div className="">
          <SideBar />
        </div>
      )}
    </>
  );
};

export default Layout;
