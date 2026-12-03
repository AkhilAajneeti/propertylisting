import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import "bootstrap/dist/css/bootstrap.min.css";
// bootstrap.bundle.min.js removed: nothing in src/ uses it. There are no
// data-bs-* attributes anywhere and no `new bootstrap.*` calls. The Navbar
// and DetailPageNavbar use react-bootstrap, which ships its own React
// implementations and does not need Bootstrap's own script. Only the CSS
// is still imported, above.
import "./index.css";
import App from "./App.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {/* App has to sit INSIDE HelmetProvider - every page's <SEO> renders
            a <Helmet>, and those need the provider as an ancestor. React 19
            hoists the tags natively so nothing is broken today, but the
            moment this is downgraded or given SSR, the tags would stop
            working. Order is unchanged: toasts first, then the app. */}
        <HelmetProvider>
          <ToastContainer position="top-right" autoClose={3000} />
          <App />
        </HelmetProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
