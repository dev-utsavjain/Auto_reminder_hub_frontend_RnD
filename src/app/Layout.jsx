import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/header/Header";

export default function Layout({ children }) {
  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
