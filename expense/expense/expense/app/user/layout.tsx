import Navbar from "@/app/components/navbar";
import Sidebar from "@/app/components/sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar title="User Dashboard" />
      <div className="flex text-black">
        <Sidebar role="user" />
        <main className="flex-1 p-6 bg-gray-100 min-h-screen text-black">
          {children}
        </main>
      </div>
    </>
  );
}
