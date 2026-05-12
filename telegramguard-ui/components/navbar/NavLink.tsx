interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export function NavLink({ href, children }: NavLinkProps) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-black lowercase hover:opacity-70 transition-opacity"
    >
      {children}
    </a>
  );
}
