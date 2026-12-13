import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const TITLES = { '/': 'Dashboard', '/add': 'Add Entry', '/expenses': 'Expense List', '/categories': 'Categories', '/analytics': 'Analytics', '/settings': 'Settings' };

export default function Navbar({ onMenu }) {
  const { pathname } = useLocation();
  return (
    <header className="navbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <h1>{TITLES[pathname] || 'Expense Tracker'}</h1>
      <span className="navbar-date">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
    </header>
  );
}
