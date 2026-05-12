export function NavIcons() {
  return (
    <div className="flex items-center gap-3">
      <a
        href="/login"
        className="text-sm font-medium text-black lowercase hover:opacity-70 transition-opacity"
      >
        log in
      </a>
      <a
        href="/signup"
        className="px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:opacity-80 transition-opacity lowercase"
      >
        get started free
      </a>
    </div>
  );
}
