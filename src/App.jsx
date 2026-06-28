import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import AppRouter from "./routes/AppRouter";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
// import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Navbar />
      {/* <Home /> */}
      <AppRouter />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
