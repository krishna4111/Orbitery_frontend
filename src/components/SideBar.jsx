import {
  Sidebar,
  SidebarItems,
  SidebarItem,
  SidebarItemGroup,
  SidebarLogo,
} from "flowbite-react";
import orbitLogo from "../assets/logo_1.png";
import { NAV_ITEMS } from "../confic/navigation";
import { Link, useMatch } from "react-router-dom";

const NavItem = ({ to, icon, label }) => {
  const isActive = useMatch({ path: to, end: false }); // end: false => "/tickets" is also active on "/tickets/123"
  return (
    <SidebarItem as={Link} to={to} icon={icon} active={isActive}>
      {label}
    </SidebarItem>
  );
};

const SideBar = () => {
  return (
    <Sidebar aria-label="Sidebar with multi-level dropdown example">
      <SidebarLogo img={orbitLogo} imgAlt="Orbit Desk logo">
        Orbit Desk
      </SidebarLogo>
      <SidebarItems>
        <SidebarItemGroup>
          {NAV_ITEMS.map((navItem) => {
            return <NavItem key={navItem.to} {...navItem} />;
          })}
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
};

export default SideBar;
