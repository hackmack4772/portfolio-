import { User, Code, FolderOpen, Mail, Palette, LogOut, Globe } from 'lucide-react';
const items = [
  ['about', 'About me', User], ['skills', 'Skills', Code], ['projects', 'Projects', FolderOpen],
  ['contact', 'Contact details', Mail], ['colors', 'Admin colours', Palette],
];
export default function Sidebar({ activeSection, setActiveSection, onLogout }) {
  return <aside className="w-full md:fixed md:inset-y-0 md:left-0 md:w-64 border-b md:border-b-0 md:border-r border-border-base p-4 md:p-6 flex flex-col gap-6 bg-bg-base">
    <h2 className="text-lg font-bold">Portfolio manager</h2>
    <nav aria-label="Admin sections" className="grid grid-cols-2 md:grid-cols-1 gap-2">
      {items.map(([id, label, Icon]) => <button type="button" key={id}
        aria-current={activeSection === id ? 'page' : undefined}
        onClick={() => setActiveSection(id)}
        className={`min-h-11 flex items-center gap-2 rounded-lg p-3 text-sm text-left border ${activeSection === id ? 'border-accent text-accent' : 'border-border-base'}`}>
          <Icon aria-hidden="true" size={18}/>{label}
      </button>)}
    </nav>
    <div className="flex flex-wrap gap-3 md:mt-auto">
      <a href="/" className="min-h-11 flex gap-2 items-center" target="_blank" rel="noopener noreferrer"><Globe size={18}/>View site</a>
      <button type="button" className="min-h-11 flex gap-2 items-center" onClick={onLogout}><LogOut size={18}/>Sign out</button>
    </div>
  </aside>;
}
