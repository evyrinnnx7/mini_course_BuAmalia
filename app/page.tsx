export default function Home() {
  return (
    <main className="bg-[#FBEFEF] min-h-screen">

      {/* Navbar */}
     <header className="sticky top-0 bg-[#C5B3D3] shadow-md z-50">
  <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">
    <h1 className="text-2xl font-bold text-[#FCF8F8]">
      Code-X
    </h1>

    <div className="flex items-center gap-8">
      <nav className="flex gap-8 text-[#FCF8F8]">
        <a href="..." className="hover:text-blue-600">
          Home
        </a>
        <a href="..." className="hover:text-blue-600">
          Courses
        </a>
      </nav>

      <button className="bg-[#FCF8F8] font-semibold text-[#C5B3D3] px-5 py-2 rounded-lg hover:bg-[#9a8cb6] transition">
        Login
      </button>
    </div>
  </div>
</header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6 text-[#9e82b4]">
        <h2 className="text-5xl font-bold mb-5">
          Code-X Course Catalog
        </h2>
        <p className="text-[#b18188] text-lg mb-8">
          Temukan berbagai kursus terbaik untuk meningkatkan skill
          pemrograman dan desainmu.
        </p>
        <button className="bg-[#9e82b4] text-white px-8 py-3 rounded-xl hover:bg-[#C5B3D3] transition">
          Jelajahi Kursus
        </button>
      </section>

      {/* Catalog */}
      <section className="max-w-6xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="bg-[#d2c5dc] rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-6">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              Beginner
            </span>
            <h3 className="text-2xl font-bold mt-5 text-gray-700">
              Belajar HTML
            </h3>
            <p className="text-gray-600 mt-3">
              Pelajari dasar HTML untuk membuat struktur website yang rapi.
            </p>
            <p className="text-white text-xl font-bold mt-5">
              Rp99.000
            </p>
            <button className="mt-6 w-full bg-[#9e82b4] text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Ikuti
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-[#d2c5dc] rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-6">
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
              Popular
            </span>
            <h3 className="text-2xl font-bold mt-5 text-gray-700">
              Belajar CSS
            </h3>
            <p className="text-gray-600 mt-3">
              Kuasai CSS agar website menjadi lebih menarik dan responsif.
            </p>
            <p className="text-white text-xl font-bold mt-5">
              Rp129.000
            </p>
            <button className="mt-6 w-full bg-[#9e82b4] text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Ikuti
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-[#d2c5dc] rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-6">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
              Intermediate
            </span>
            <h3 className="text-2xl font-bold mt-5 text-gray-700">
              UI/UX Design
            </h3>
            <p className="text-gray-600 mt-3">
              Pelajari prinsip desain antarmuka menggunakan Figma.
            </p>
            <p className="text-[white] text-xl font-bold mt-5">
              Rp149.000
            </p>
            <button className="mt-6 w-full bg-[#9e82b4] text-white py-3 rounded-lg hover:bg-blue-700 transition">
              Ikuti
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}