import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Tags, BarChart3, Settings, Wallet, X } from 'lucide-react';

const LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/add', label: 'Add Entry', icon: PlusCircle },
  { to: '/expenses', label: 'Expense List', icon: List },
  { to: '/categories', label: 'Categories', icon: Tags },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="logo"><Wallet size={20} /></span>
          <span>Expense Tracker</span>
          <button className="icon-btn close-btn" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav>
          {LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
