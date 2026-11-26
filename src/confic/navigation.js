// src/config/navigation.js
import { ImTicket } from "react-icons/im";
import { RiTeamFill } from "react-icons/ri";
import { FaBuilding } from "react-icons/fa6";
import { RxDashboard } from "react-icons/rx";

export const NAV_ITEMS = [
  { label: "Tickets", to: "/tickets", icon: ImTicket },
  { label: "Team", to: "/teams", icon: RiTeamFill },
  { label: "Clients", to: "/clients", icon: FaBuilding },
  { label: "Dashboard", to: "/dashboards", icon: RxDashboard },
];
