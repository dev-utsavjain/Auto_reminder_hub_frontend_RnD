export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white dark:bg-[#111921] px-6">
      <h1 className="text-lg font-semibold hidden sm:block">
        Dashboard Overview
      </h1>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <img
          className="h-9 w-9 rounded-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw0OhoPFl5Lpou7gi7-8l-y7fVe-0lPPhqRaAkPZBQ37KoiHUxEoMGcx2P3sK6G6yup65vt929TN2UCObQWUsIr-bAZIiCfaPo7GXOxLNofows7jcw8C-NI4uhzANelcSf1wsQZPjKyGwQw8TiX7fH3qWHSYn5w-oLQqC0HgSGprgVG9T6KwYWSCVjdgDXKP9sU5M1gwDQyaP4bdy_qS6sqcAS5mCbQaQZenLsrUSefSbXh6vKSZtZgLZ-PqcfYZFm-v4SGlnW_u8"
          alt="Profile"
        />
      </div>
    </header>
  );
}
