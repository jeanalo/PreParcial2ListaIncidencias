import { useContext } from "react";
import { IncidentCard } from "../../components/IncidentCard";
import { IncidentsContext } from "../../context/IncidentsContext";
import type { Incident } from "../../types/Incident";

export const IncidentDashboard = () => {
  const {
    incidentsList,
    priorityFilter,
    statusFilter,
    setPriorityFilter,
    setStatusFilter,
  } = useContext(IncidentsContext);

  let filteredIncidents = incidentsList;

  // Filtrar por prioridad
  if (priorityFilter !== "all") {
    filteredIncidents = filteredIncidents.filter(
      (incident: Incident) => incident.priority === priorityFilter,
    );
  }

  // Filtrar por estado
  if (statusFilter !== "all") {
    filteredIncidents = filteredIncidents.filter(
      (incident: Incident) => incident.status === statusFilter,
    );
  }

  return (
    <>
      <h1>Dashboard incidencias</h1>

      {/* SELECTORES */}
      <div>
        <label>Prioridad: </label>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">Todas</option>
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>

        <label>Estado: </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Todos</option>
          <option value="pending">Pendiente</option>
          <option value="in-progress">En proceso</option>
          <option value="resolved">Resuelta</option>
        </select>
      </div>

      {/* RENDERIZAR LA LISTA FILTRADA */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {filteredIncidents.map((incident: Incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))}
      </div>
    </>
  );
};
