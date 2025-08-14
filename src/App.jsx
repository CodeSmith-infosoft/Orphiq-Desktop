import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/layout";
import { PUBLIC_ROUTES, ROUTES } from "./routes";
import ScrollToTop from "./components/autoscroll/ScrollToTop";
import { Toaster } from "react-hot-toast";
import { store } from "./redux/store";
import { Provider } from "react-redux";
import RejectAuth from "./routes/RejectAuth";
import RequireAuth from "./routes/RequireAuth";

function App() {
  return (
    <>
      <div>
        <Provider store={store}>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route element={<RejectAuth />}>
                {PUBLIC_ROUTES.map(({ path, component }) => (
                  <Route path={path} element={<Layout>{component}</Layout>} />
                ))}
              </Route>
              <Route element={<RequireAuth />}>
                {ROUTES.map(({ path, component }) => (
                  <Route path={path} element={<Layout>{component}</Layout>} />
                ))}
              </Route>
            </Routes>
          </BrowserRouter>
        </Provider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#fff",
              color: "#374151",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              fontSize: "14px",
              maxWidth: "400px",
            },
            success: {
              iconTheme: {
                primary: "#10B981",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
            loading: {
              iconTheme: {
                primary: "#3B82F6",
                secondary: "#fff",
              },
            },
          }}
        />
      </div>
    </>
  );
}

export default App;
