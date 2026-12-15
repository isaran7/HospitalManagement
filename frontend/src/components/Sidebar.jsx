
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Settings,
  LogOut,
  Activity
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">

      <div className="logo">
        <Activity size={28} />
        <h2>MediCare</h2>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        <a href="#" className="active">
          <LayoutDashboard size={19} />
          Dashboard
        </a>

        <a href="#">
          <Users size={19} />
          Patients
        </a>

        <a href="#">
          <Stethoscope size={19} />
          Doctors
        </a>

        <a href="#">
          <CalendarDays size={19} />
          Appointments
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#">
          <Settings size={19} />
          Settings
        </a>

        <a href="#">
          <LogOut size={19} />
          Logout
        </a>
      </div>

    </aside>
  );
};

export default Sidebar;
