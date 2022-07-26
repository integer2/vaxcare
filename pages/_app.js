import { AuthProvider } from "../context/auth";
import "../styles/globals.css";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.min.css";

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
      <ToastContainer limit={3} pauseOnFocusLoss={false} pauseOnHover={false} />
    </AuthProvider>
  );
}

export default MyApp;
