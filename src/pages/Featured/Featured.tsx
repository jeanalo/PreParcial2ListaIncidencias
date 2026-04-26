import { useContext } from "react";
import { IncidentsContext } from "../../context/IncidentsContext";
import { IncidentCard } from "../../components/IncidentCard";
import type { Incident } from "../../types/Incident";

export const Featured = () => {
  const { incidentsFeature } = useContext(IncidentsContext);

  console.log("incidentsFeature:", incidentsFeature); // <- AGREGA ESTO
  return (
    <>
      <h1>Incidencias Destacadas</h1>

      {incidentsFeature.length === 0 ? (
        <p>No hay incidencias destacadas</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {incidentsFeature.map((incident: Incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      )}
    </>
  );
};
