import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search">
      <Search size={16} />
      <input type="search" placeholder="Search by purpose" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
