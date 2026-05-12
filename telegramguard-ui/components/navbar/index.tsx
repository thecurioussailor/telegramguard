import { NavLogo } from "./NavLogo";
import { NavLink } from "./NavLink";
import { NavIcons } from "./NavIcons";

export function Navbar() {
  return (
    <header className="w-full border-b border-black" style={{ backgroundColor: "#7598C7" }}>
      <div className="mx-auto px-6 h-12 flex items-center justify-between">
        <NavLogo />

        <nav className="flex items-center gap-8" aria-label="Main navigation">
          <NavLink href="/pricing"></NavLink>
        </nav>

        <NavIcons />
      </div>
    </header>
  );
}
