import { Outlet } from "react-router";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="bg-white">
      <nav>
        <Navbar />
      </nav>
      <main className="max-w-7xl min-h-screen mx-auto px-4">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
