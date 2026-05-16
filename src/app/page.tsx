const vehicleListings = [
  {
    id: 1,
    name: "Toyota Landcruiser 79 Series Tour Van",
    year: "2011",
    price: "KES 8,500,000",
    location: "Nairobi",
    mileage: "128,000 km",
    fuel: "Diesel",
    transmission: "Manual",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,
    name: "Nissan Juke",
    year: "2015",
    price: "KES 1,350,000",
    location: "Nairobi",
    mileage: "74,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    name: "Honda Stepwagon",
    year: "2014",
    price: "KES 1,750,000",
    location: "Nairobi",
    mileage: "92,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 4,
    name: "Toyota Harrier",
    year: "2005",
    price: "KES 1,450,000",
    location: "Nairobi",
    mileage: "139,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 5,
    name: "Toyota Hilux Surf",
    year: "2008",
    price: "KES 2,350,000",
    location: "Nairobi",
    mileage: "118,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 6,
    name: "Toyota Harrier Premium",
    year: "2017",
    price: "KES 4,850,000",
    location: "Nairobi",
    mileage: "51,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 7,
    name: "Toyota Corolla Fielder",
    year: "2019",
    price: "KES 2,100,000",
    location: "Nairobi",
    mileage: "47,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 8,
    name: "Suzuki Jimny",
    year: "2016",
    price: "KES 2,450,000",
    location: "Nairobi",
    mileage: "63,000 km",
    fuel: "Petrol",
    transmission: "Manual",
    image:
      "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 9,
    name: "Nissan X-Trail",
    year: "2003",
    price: "KES 890,000",
    location: "Nairobi",
    mileage: "168,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 10,
    name: "Toyota Vanguard",
    year: "2007",
    price: "KES 1,980,000",
    location: "Nairobi",
    mileage: "110,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 11,
    name: "Nissan Teana",
    year: "2016",
    price: "KES 1,950,000",
    location: "Nairobi",
    mileage: "71,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 12,
    name: "Mercedes Benz Sprinter 313",
    year: "2016",
    price: "KES 4,200,000",
    location: "Nairobi",
    mileage: "89,000 km",
    fuel: "Diesel",
    transmission: "Manual",
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 13,
    name: "Toyota Landcruiser 200 Series 70th Anniversary",
    year: "2015",
    price: "KES 13,500,000",
    location: "Nairobi",
    mileage: "66,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-black px-8 py-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-black shadow-xl">
            CL
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-wide">
              Car-Lins
            </h1>

            <p className="text-sm tracking-wide text-gray-400">
              Drive Beyond Limits
            </p>
          </div>
        </div>

        <div className="hidden gap-8 md:flex">
          <a href="#inventory" className="transition hover:text-gray-300">
            Inventory
          </a>

          <a href="#why" className="transition hover:text-gray-300">
            Why Us
          </a>

          <a href="#contact" className="transition hover:text-gray-300">
            Contact
          </a>
        </div>

        <button className="rounded-2xl bg-white px-5 py-3 font-semibold text-black transition hover:scale-105">
          Sell Your Car
        </button>
      </nav>

      {/* Hero */}
      <section
        className="relative flex h-[90vh] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-6xl px-6 text-center text-white">
          <h2 className="mb-6 text-5xl font-extrabold leading-tight md:text-7xl">
            Kenya’s Premium Vehicle Marketplace
          </h2>

          <p className="mx-auto mb-10 max-w-3xl text-lg text-gray-200 md:text-2xl">
            Discover luxury, performance, and trusted nationwide vehicle
            delivery with Car-Lins.
          </p>

          <div className="mx-auto grid max-w-5xl gap-4 rounded-3xl bg-white p-5 shadow-2xl md:grid-cols-4">
            <select className="rounded-xl border p-4 text-black">
              <option>Vehicle Make</option>
            </select>

            <select className="rounded-xl border p-4 text-black">
              <option>Model</option>
            </select>

            <select className="rounded-xl border p-4 text-black">
              <option>Price Range</option>
            </select>

            <button className="rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800">
              Search Vehicles
            </button>
          </div>
        </div>
      </section>

      {/* Inventory */}
      <section
        id="inventory"
        className="px-6 py-20 md:px-16"
      >
        <div className="mb-14 text-center">
          <h3 className="text-5xl font-extrabold">
            Available Inventory
          </h3>

          <p className="mt-4 text-lg text-gray-600">
            Browse premium vehicles currently available at Car-Lins.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {vehicleListings.map((car) => (
            <div
              key={car.id}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-2xl font-bold">
                      {car.name}
                    </h4>

                    <p className="mt-2 text-gray-500">
                      {car.year} Model
                    </p>
                  </div>

                  <span className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white">
                    Featured
                  </span>
                </div>

                <p className="mt-5 text-2xl font-extrabold text-black">
                  {car.price}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="rounded-xl bg-gray-100 p-3">
                    📍 {car.location}
                  </div>

                  <div className="rounded-xl bg-gray-100 p-3">
                    ⛽ {car.fuel}
                  </div>

                  <div className="rounded-xl bg-gray-100 p-3">
                    ⚙️ {car.transmission}
                  </div>

                  <div className="rounded-xl bg-gray-100 p-3">
                    🛣️ {car.mileage}
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <button className="flex-1 rounded-2xl bg-black py-3 font-semibold text-white transition hover:bg-gray-800">
                    View Details
                  </button>

                  <button className="rounded-2xl border border-black px-6 py-3 font-semibold transition hover:bg-gray-100">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section
        id="why"
        className="bg-black px-6 py-20 text-white md:px-16"
      >
        <div className="mb-14 text-center">
          <h3 className="text-5xl font-extrabold">
            Why Buyers Choose Car-Lins
          </h3>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
            <h4 className="mb-5 text-2xl font-bold">
              Verified Vehicles
            </h4>

            <p className="text-gray-300">
              Every vehicle is professionally inspected
              before being listed on our marketplace.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
            <h4 className="mb-5 text-2xl font-bold">
              Nationwide Reach
            </h4>

            <p className="text-gray-300">
              Buyers from every county in Kenya can
              access our premium inventory online.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
            <h4 className="mb-5 text-2xl font-bold">
              Trusted Marketplace
            </h4>

            <p className="text-gray-300">
              Built with professionalism, security,
              and customer trust in mind.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center md:px-16">
        <h3 className="text-5xl font-extrabold">
          Your Next Vehicle Starts Here
        </h3>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600">
          Discover premium vehicles from Car-Lins and
          experience a smarter way to buy cars in Kenya.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-5 md:flex-row">
          <button className="rounded-2xl bg-black px-10 py-4 text-lg font-semibold text-white transition hover:bg-gray-800">
            Browse Inventory
          </button>

          <button className="rounded-2xl border border-black px-10 py-4 text-lg font-semibold transition hover:bg-gray-100">
            Contact Sales
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-black px-6 py-12 text-center text-gray-300"
      >
        <div className="mb-6 flex flex-col items-center justify-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl font-extrabold text-black">
            CL
          </div>

          <h4 className="text-3xl font-extrabold text-white">
            Car-Lins
          </h4>

          <p className="text-gray-400">
            Drive Beyond Limits
          </p>
        </div>

        <p>
          Nairobi, Kenya • +254 700 000 000 •
          info@carlins.co.ke
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 Car-Lins. All rights reserved.
        </p>
      </footer>
    </main>
  );
}