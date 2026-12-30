
import { useState } from 'react';

interface NavbarProps {
    pageIndex: number;
    setPageIndex: (index: number) => void;
    loggedInUser: string | null;
}

function Navbar(prop: NavbarProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const navbarItems = [
        { label: 'Home', index: 0 },
        { label: 'Play', index: 1 },
        { label: 'About', index: 10 },
        { label: prop.loggedInUser || 'Sign in', index: 20 }
    ];

    function navigate(index: number) {
        prop.setPageIndex(index);
        setMenuOpen(false);
    }

    return (
        <nav className="w-full border-b border-stone-200 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">
                        lukasprogram's typewriter
                    </h1>

                    {/* Desktop navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navbarItems.map(item => (
                            <button
                                key={item.index}
                                onClick={() => navigate(item.index)}
                                className={`text-sm transition ${
                                    prop.pageIndex === item.index
                                        ? 'text-stone-900 font-semibold'
                                        : 'text-stone-500 hover:text-stone-900'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? '✕' : '☰'}
                    </button>

                </div>

                {/* Mobile navigation */}
                {menuOpen && (
                    <div className="md:hidden flex flex-col gap-4 pb-5">
                        {navbarItems.map(item => (
                            <button
                                key={item.index}
                                onClick={() => navigate(item.index)}
                                className={`text-left text-sm ${
                                    prop.pageIndex === item.index
                                        ? 'font-semibold text-stone-900'
                                        : 'text-stone-500'
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
