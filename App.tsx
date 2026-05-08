import "./styles.css";
export default function RentroHomepage() {
  const featuredProperties = [
    {
      title: "Premium 2BHK Apartment",
      location: "BTM Layout, Bangalore",
      rent: "₹28,000/month",
      furnishing: "Semi Furnished",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Luxury Studio Apartment",
      location: "HSR Layout, Bangalore",
      rent: "₹19,500/month",
      furnishing: "Fully Furnished",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Modern 1BHK Flat",
      location: "Koramangala, Bangalore",
      rent: "₹22,000/month",
      furnishing: "Fully Furnished",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-900 flex items-center justify-center text-white text-xl font-bold shadow-lg">
              R
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">RentRo</h1>
              <p className="text-xs text-slate-500">
                Zero Brokerage. Zero Maintenance Hassle.
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-blue-700 transition">
              Home
            </a>
            <a href="#" className="hover:text-blue-700 transition">
              Properties
            </a>
            <a href="#" className="hover:text-blue-700 transition">
              About
            </a>
            <a href="#" className="hover:text-blue-700 transition">
              Contact
            </a>
          </div>

          <button className="bg-blue-900 text-white px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition">
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center text-center">
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-modern-apartment-1560911962856?download=1080p"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-5xl px-6">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white backdrop-blur px-5 py-2 rounded-full mb-6">
            <span>✔ Verified by RentRo</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Find Your Perfect
            <span className="text-yellow-300"> Rental Home</span>
            <br />
            In Bangalore
          </h1>

          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto mb-10">
            Premium apartments, flats, villas & studio homes with zero brokerage
            and hassle-free living support.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-3xl p-5 shadow-2xl max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Search Area"
              className="border border-slate-200 rounded-2xl px-4 py-4 outline-none"
            />

            <select className="border border-slate-200 rounded-2xl px-4 py-4 outline-none">
              <option>Property Type</option>
              <option>1RK</option>
              <option>1BHK</option>
              <option>2BHK</option>
              <option>3BHK</option>
            </select>

            <select className="border border-slate-200 rounded-2xl px-4 py-4 outline-none">
              <option>Furnishing</option>
              <option>Non Furnished</option>
              <option>Semi Furnished</option>
              <option>Fully Furnished</option>
            </select>

            <select className="border border-slate-200 rounded-2xl px-4 py-4 outline-none">
              <option>Budget</option>
              <option>Below ₹15K</option>
              <option>₹15K - ₹25K</option>
              <option>₹25K - ₹50K</option>
            </select>

            <button className="bg-blue-900 text-white rounded-2xl font-semibold hover:scale-105 transition">
              Search Properties
            </button>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-14">
            <div>
              <p className="text-blue-900 font-semibold mb-2">
                FEATURED LISTINGS
              </p>
              <h2 className="text-4xl font-black">Premium Properties</h2>
            </div>

            <button className="border border-slate-300 px-5 py-3 rounded-2xl hover:bg-slate-100 transition">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div
                key={index}
                className="bg-white rounded-[28px] overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />

                  <div className="absolute top-4 left-4 bg-blue-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                    Verified by RentRo
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{property.title}</h3>
                  <p className="text-slate-500 mb-4">{property.location}</p>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-slate-400">Monthly Rent</p>
                      <p className="text-2xl font-black text-blue-900">
                        {property.rent}
                      </p>
                    </div>

                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-xl text-sm font-medium">
                      {property.furnishing}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-900 text-white py-3 rounded-2xl font-semibold hover:opacity-90 transition">
                      Schedule Visit
                    </button>

                    <button className="flex-1 border border-slate-300 py-3 rounded-2xl font-semibold hover:bg-slate-100 transition">
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why RentRo */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-900 font-semibold mb-3">WHY RENTRO</p>
          <h2 className="text-4xl font-black mb-14">
            A Better Rental Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              "Zero Brokerage",
              "Verified Properties",
              "Hassle-Free Living Plan",
              "Fast Visit Scheduling",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-[28px] p-8 shadow-lg"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-900 text-white flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hassle Free Living Plan */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-950 to-blue-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-300 font-semibold mb-3">RENTRO CARE</p>
          <h2 className="text-5xl font-black mb-8">Hassle-Free Living Plan</h2>

          <p className="text-lg text-slate-200 leading-relaxed mb-10">
            RentRo directly manages verified properties to provide a smooth and
            stress-free rental experience in Bangalore. A one-time onboarding
            fee of ₹3,999 applies during move-in.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 backdrop-blur rounded-[28px] p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Monthly Support</h3>
              <ul className="space-y-3 text-slate-200">
                <li>• ₹1,000/month for rentals above ₹15K</li>
                <li>• ₹500/month for rentals below ₹15K</li>
                <li>• Plumbing support</li>
                <li>• Electrical maintenance</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-[28px] p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Included Benefits</h3>
              <ul className="space-y-3 text-slate-200">
                <li>• Verified homes</li>
                <li>• Move-in ready properties</li>
                <li>• Rental agreement assistance</li>
                <li>• Faster issue resolution</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-3xl font-black text-blue-900 mb-4">RentRo</h3>
            <p className="text-slate-500 leading-relaxed">
              Premium rental platform for apartments, flats, villas & studio
              homes in Bangalore.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-slate-500">
              <li>Home</li>
              <li>Properties</li>
              <li>Schedule Visit</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Areas</h4>
            <ul className="space-y-3 text-slate-500">
              <li>Christ University</li>
              <li>BTM Layout</li>
              <li>HSR Layout</li>
              <li>Koramangala</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-slate-500">
              <li>📞 +91 77953 44141</li>
              <li>📍 Bangalore</li>
              <li>✉ rentroblr@gmail.com</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
