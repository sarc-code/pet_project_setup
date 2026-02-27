import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Users, Shield } from 'lucide-react'

const Home = () => {
  return (
    <div className="min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find a Loving Home <br />
            <span className="text-primary-400">For Every Paw</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Every pet deserves love, care, and a second chance.
            Start your journey today and make a difference.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/browse-pets"
              className="px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-full font-semibold transition-all shadow-lg"
            >
              Browse Pets
            </Link>

            <Link
              to="/register"
              className="px-8 py-4 border-2 border-white hover:bg-white hover:text-primary-700 rounded-full font-semibold transition-all"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>


      {/* ================= STATS SECTION ================= */}
      <section className="py-24 bg-gradient-to-r from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="bg-white rounded-2xl shadow-lg p-10 text-center hover:scale-105 transition">
              <Heart className="h-14 w-14 text-red-500 mx-auto mb-6" />
              <h3 className="text-4xl font-bold text-gray-900">1,200+</h3>
              <p className="text-lg text-gray-600 mt-2">Happy Pets Adopted</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-10 text-center hover:scale-105 transition">
              <Users className="h-14 w-14 text-blue-500 mx-auto mb-6" />
              <h3 className="text-4xl font-bold text-gray-900">50+</h3>
              <p className="text-lg text-gray-600 mt-2">Trusted Partner Shelters</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-10 text-center hover:scale-105 transition">
              <Shield className="h-14 w-14 text-green-500 mx-auto mb-6" />
              <h3 className="text-4xl font-bold text-gray-900">100%</h3>
              <p className="text-lg text-gray-600 mt-2">Verified & Safe Adoption</p>
            </div>

          </div>
        </div>
      </section>


      {/* ================= FEATURED PETS ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Adorable Friends 🐶🐱
            </h2>
            <p className="text-lg text-gray-600">
              These lovely companions are waiting for a forever home
            </p>
          </div>

          {/* Grid Start */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Pet 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
                  alt="Bella"
                  className="h-72 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                  Bella
                </h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-gray-700 font-medium">Golden Retriever</p>
                <p className="text-sm text-gray-500 mt-1">Age: 2 Years</p>
              </div>
            </div>

            {/* Pet 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80"
                  alt="Charlie"
                  className="h-72 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                  Charlie
                </h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-gray-700 font-medium">Persian Cat</p>
                <p className="text-sm text-gray-500 mt-1">Age: 1 Year</p>
              </div>
            </div>

            {/* Pet 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80"
                  alt="Coco"
                  className="h-72 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                  Coco
                </h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-gray-700 font-medium">Holland Lop Rabbit</p>
                <p className="text-sm text-gray-500 mt-1">Age: 1.5 Years</p>
              </div>
            </div>

          </div> {/* ✅ Grid properly closed */}

          {/* Button Outside Grid */}
          <div className="text-center mt-14">
            <Link
              to="/browse-pets"
              className="px-8 py-4 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition"
            >
              View More Pets
            </Link>
          </div>

        </div>
      </section>


      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-gradient-to-b from-white to-primary-50">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your New Best Friend in 3 Simple Steps 🐾
            </h2>
            <p className="text-lg text-gray-600">
              A smooth and safe adoption journey designed with love
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            <div className="bg-white rounded-2xl p-10 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-2xl font-bold">1</div>
              <h3 className="text-2xl font-semibold mb-3">Browse Pets</h3>
              <p className="text-gray-600">Explore adorable pets by breed, age, and location.</p>
            </div>

            <div className="bg-white rounded-2xl p-10 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">2</div>
              <h3 className="text-2xl font-semibold mb-3">Apply for Adoption</h3>
              <p className="text-gray-600">Submit your application and connect with shelters.</p>
            </div>

            <div className="bg-white rounded-2xl p-10 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-2xl font-bold">3</div>
              <h3 className="text-2xl font-semibold mb-3">Welcome Home</h3>
              <p className="text-gray-600">Complete the process and bring your new friend home.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default Home