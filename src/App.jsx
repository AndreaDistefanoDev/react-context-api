import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Products from "./pages/Products"
import About from "./pages/AboutUs"
import Layout from "./layout/Layout"
import SingleProduct from "./pages/SingleProduct"
import NotFound from "./pages/NotFound"
import { BudgetProvider } from "./context/BudgetContext";

function App() {





  return (
    <>
      <BudgetProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<SingleProduct />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </BudgetProvider>

    </>
  )
}

export default App
