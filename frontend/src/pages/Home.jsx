import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Heart, Users, Shield, ArrowRight } from 'lucide-react'
import PetCard from '../components/PetCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { petsAPI } from '../services/api'

const Home = () => {
  const [featuredPets, setFeaturedPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchFeaturedPets = async () => {
      try {
        const response = await petsAPI.getAll({ status: 'available', limit: 6 })
        setFeaturedPets(response.data.pets || [])
      } catch (error) {
        console.error('Error fetching featured pets:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedPets()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/browse-pets?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Companion
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Connect with loving pets waiting for their forever homes
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex bg-white rounded-lg shadow-lg overflow-hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by species, breed, or location..."
                  className="flex-1 px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 px-6 py-4 flex items-center transition-colors"
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">1,200+</h3>
              <p className="text-gray-600">Pets Adopted</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-600">Partner Shelters</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <Shield className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">100%</h3>
              <p className="text-gray-600">Verified Shelters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Pets</h2>
            <p className="text-lg text-gray-600">Meet some of our adorable pets looking for loving homes</p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <LoadingSpinner size="large" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {featuredPets.map((pet) => (
                  <PetCard key={pet.id} pet={pet} />
                ))}
              </div>

              {featuredPets.length > 0 && (
                <div className="text-center">
                  <Link
                    to="/browse-pets"
                    className="btn btn-primary inline-flex items-center"
                  >
                    View All Pets
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Simple steps to find your new best friend</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Browse Pets</h3>
              <p className="text-gray-600">Search through our database of available pets</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Apply for Adoption</h3>
              <p className="text-gray-600">Submit your adoption application for your chosen pet</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Welcome Home</h3>
              <p className="text-gray-600">Complete the process and bring your new friend home</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Adopt?</h2>
          <p className="text-xl mb-8">Start your journey to finding the perfect companion today</p>
          <div className="space-x-4">
            <Link to="/browse-pets" className="btn bg-white text-primary-600 hover:bg-gray-100">
              Browse Pets
            </Link>
            <Link to="/register" className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
