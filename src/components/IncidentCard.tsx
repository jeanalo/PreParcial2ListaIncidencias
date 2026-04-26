import { useContext } from "react";
import { IncidentsContext } from "../context/IncidentsContext";

export const IncidentCard = ({ incident }: any) => {
  const { handleIncidentFeature, changeIncidentStatus, incidentsFeature } =
    useContext(IncidentsContext);

  // Verificar si esta incidencia está destacada
  const isFeature = incidentsFeature.some((item) => item.id === incident.id);

  return (
    <div>
      <p>{incident.id}</p>
      <p>{incident.title}</p>
      <p>{incident.user}</p>
      <p>{incident.category}</p>
      <p>{incident.priority}</p>
      <p>{incident.status}</p>
      <p>{incident.date}</p>
      <p>{incident.description}</p>

      <button onClick={() => handleIncidentFeature(incident)}>
        {isFeature ? "⭐ Quitar destacado" : "☆ Destacar"}
      </button>

      {incident.status === "pending" && (
        <button
          onClick={() => changeIncidentStatus(incident.id, "in-progress")}
        >
          Marcar en proceso
        </button>
      )}

      {incident.status === "in-progress" && (
        <button onClick={() => changeIncidentStatus(incident.id, "resolved")}>
          Marcar resuelta
        </button>
      )}

      {incident.status === "resolved" && <p>✅ Incidencia terminada</p>}
    </div>
  );
};
