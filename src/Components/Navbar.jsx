const Navbar = () => {
  return (
    <header className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-wide">
          Cultre Boat
        </h1>

        <nav className="hidden md:flex gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-black">Stories</a>
          <a href="#" className="hover:text-black">People</a>
          <a href="#" className="hover:text-black">Culture</a>
          <a href="#" className="hover:text-black">About</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
