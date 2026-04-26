import { Routes, Route, Link } from "react-router-dom"; // <- importa Link
import { IncidentsProvider } from "./context/IncidentsContext";
import { IncidentDashboard } from "./pages/IncidentDashboard/IncidentDashboard";
import { Featured } from "./pages/Featured/Featured";
import { Summary } from "./pages/Summary/Summary";

function App() {
  return (
    <IncidentsProvider>
      <nav>
        {/* CAMBIA <a href> por <Link to> */}
        <Link to="/">Daboard</Link> | <Link to="/featured">Destacadas</Link> |{" "}
        <Link to="/summary">Resumen</Link>
      </nav>

      <Routes>
        <Route path="/" element={<IncidentDashboard />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </IncidentsProvider>
  );
}

export default App;
