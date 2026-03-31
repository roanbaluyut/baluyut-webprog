import { NavLink } from 'react-router-dom';
import wflogo from '../assets/wireframe logo.png';

const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Articles', to: '/articles' },
];

const navLinkClassName = ({ isActive }) =>
    [
        'rounded-full border-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition',
        isActive
            ? 'border-zinc-100/95 bg-zinc-100/95 text-zinc-900'
            : 'border-transparent text-zinc-500 hover:border-zinc-100/95 hover:bg-zinc-900 hover:text-zinc-100/95',
    ].join(' ');

const NavBar = () => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-zinc-100/95 bg-zinc-900 backdrop-blur">
            <div className="flex w-full items-center justify-between px-4 py-4 md:px-6 lg:px-8">
                <NavLink to="/" className="flex items-center justify-start gap-3">

                    <div className="space-y-0.5">
                        <img className="h-10 w-auto object-contain" src={wflogo} alt="Wireframe Logo" />
                    </div>
                </NavLink>

                <nav className="hidden items-center justify-end gap-2 md:flex">
                    {links.map((link) => (
                        <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navLinkClassName}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default NavBar;