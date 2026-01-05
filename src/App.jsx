import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage";

function App() {
  return (
  <>
    <Header />

    <main className="page-content">
      <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
    </main>
  </>

  );
}

export default App;
