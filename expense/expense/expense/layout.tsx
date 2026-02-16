import Navbar from "./app/components/navbar";
import Sidebar from "./app/components/sidebar";

export default function MainLayout({ children }: any) {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
