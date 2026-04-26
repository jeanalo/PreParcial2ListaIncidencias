import { useContext } from "react";
import { IncidentsContext } from "../../context/IncidentsContext";

export const Summary = () => {
  const { incidentsList, incidentsFeature } = useContext(IncidentsContext);

  // AQUÍ VAN LOS CÁLCULOS
  // Total de incidencias
  const total = incidentsList.length;

  // Cantidad por estado
  const pending = incidentsList.filter((i) => i.status === "pending").length;
  const inProgress = incidentsList.filter(
    (i: any) => i.status === "in-progress",
  ).length;
  const resolved = incidentsList.filter((i) => i.status === "resolved").length;

  // Cantidad destacadas
  const featured = incidentsFeature.length;

  // Cantidad de prioridad alta
  const highPriority = incidentsList.filter(
    (i) => i.priority === "high",
  ).length;

  return (
    <>
      <h1>Resumen del Sistema</h1>

      <div>
        <h2>📊 Estadísticas Generales</h2>
        <p>Total de incidencias: {total}</p>
        <p>Pendientes: {pending}</p>
        <p>En proceso: {inProgress}</p>
        <p>Resueltas: {resolved}</p>
        <p>Destacadas: {featured}</p>
        <p>Prioridad alta: {highPriority}</p>
      </div>
    </>
  );
};
