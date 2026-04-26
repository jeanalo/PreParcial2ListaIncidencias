import { initialIncidentsData } from "../data/data";
import { createContext, useState } from "react";
import type { Incident } from "../types/Incident";

export type IncidentsContextType = {
  incidentsList: Incident[];
  incidentsFeature: Incident[];
  priorityFilter: string;
  statusFilter: string;
  setPriorityFilter: (filter: string) => void;
  setStatusFilter: (filter: string) => void;
  handleIncidentFeature: (incident: Incident) => void;
  changeIncidentStatus: (
    id: number,
    newStatus: "pending" | "in-progress" | "resolved",
  ) => void;
};

export const IncidentsContext = createContext<IncidentsContextType | null>(
  null,
);

export const IncidentsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  //Lista de incidencias
  const [incidentsList, setIncidentsList] =
    useState<Incident[]>(initialIncidentsData);
  //Lista de incidencias destacados
  const [incidentsFeature, setIncidentsFeature] = useState<Incident[]>([]);
  //Estados para los filtros
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleIncidentFeature = (incident: Incident) => {
    const exists = incidentsFeature.some((item) => item.id === incident.id);

    if (exists) {
      setIncidentsFeature(
        incidentsFeature.filter((item) => item.id !== incident.id),
      );
    } else {
      setIncidentsFeature([...incidentsFeature, incident]);
    }
  };

  const changeIncidentStatus = (
    id: number,
    newStatus: "pending" | "in-progress" | "resolved",
  ) => {
    setIncidentsList(
      incidentsList.map((incident) =>
        incident.id === id ? { ...incident, status: newStatus } : incident,
      ),
    );
  };

  return (
    <IncidentsContext.Provider
      value={{
        incidentsList,
        handleIncidentFeature,
        incidentsFeature,
        priorityFilter,
        statusFilter,
        setPriorityFilter,
        setStatusFilter,
        changeIncidentStatus,
      }}
    >
      {children}
    </IncidentsContext.Provider>
  );
};
