import { Outlet } from "react-router"
import Nav from "./components/Nav"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <nav>
      <Nav></Nav>
      </nav>

      <main className="min-h-[calc(100vh-130px)]">
        <Outlet></Outlet>
      </main>

      <footer>
        <Footer></Footer>
      </footer>
    </>
  )
}

export default App
