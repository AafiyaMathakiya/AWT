export default function Navbar({ title }: { title: string }) {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="font-semibold text-lg text-black">
        {title}
      </h1>

      <button className="text-sm text-red-600">
        Logout
      </button>
    </div>
  );
}
