import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Shield, 
  ArrowLeft,
  Send,
  CheckCircle,
  XCircle
} from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'
import { petsAPI, adoptionAPI } from '../services/api'

const PetDetails = () => {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [pet, setPet] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submittingAdoption, setSubmittingAdoption] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    fetchPetDetails()
  }, [id])

  const fetchPetDetails = async () => {
    try {
      const response = await petsAPI.getById(id)
      setPet(response.data)
    } catch (error) {
      console.error('Error fetching pet details:', error)
      toast.error('Failed to load pet details')
    } finally {
      setLoading(false)
    }
  }

  const handleAdoptionRequest = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to submit an adoption request')
      return
    }

    setSubmittingAdoption(true)
    try {
      await adoptionAPI.createRequest({
        pet_id: pet.id,
        user_id: user.id
      })
      toast.success('Adoption request submitted successfully!')
      fetchPetDetails() // Refresh pet data to update status
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit adoption request')
    } finally {
      setSubmittingAdoption(false)
    }
  }

  const nextImage = () => {
    if (pet.images && pet.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % pet.images.length)
    }
  }

  const prevImage = () => {
    if (pet.images && pet.images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + pet.images.length) % pet.images.length)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pet not found</h2>
          <Link to="/browse-pets" className="btn btn-primary">
            Browse Other Pets
          </Link>
        </div>
      </div>
    )
  }

  const imageUrl = pet.images?.[currentImageIndex]?.image_url || '/placeholder-pet.jpg'
  const hasRequestedAdoption = pet.adoption_requests?.some(req => req.user_id === user?.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/browse-pets"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Browse Pets
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Images Section */}
            <div className="relative">
              <div className="aspect-square relative">
                <img
                  src={imageUrl}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/placeholder-pet.jpg'
                  }}
                />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    pet.status === 'available' 
                      ? 'bg-green-100 text-green-800'
                      : pet.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}
                  </span>
                </div>

                {/* Image Navigation */}
                {pet.images && pet.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                    >
                      ‹
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                    >
                      ›
                    </button>
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {pet.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full ${
                            index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Details Section */}
            <div className="p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{pet.name}</h1>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{pet.shelter?.name || 'Unknown Shelter'}</span>
                </div>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Species</p>
                  <p className="font-semibold capitalize">{pet.species}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Breed</p>
                  <p className="font-semibold capitalize">{pet.breed || 'Mixed'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="font-semibold">{pet.age} years</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Gender</p>
                  <p className="font-semibold capitalize">{pet.gender}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Size</p>
                  <p className="font-semibold capitalize">{pet.size}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Added</p>
                  <p className="font-semibold">
                    {new Date(pet.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">About {pet.name}</h3>
                <p className="text-gray-600">
                  {pet.description || 'No description available for this pet.'}
                </p>
              </div>

              {/* Medical Information */}
              {pet.medical_record && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Medical Information</h3>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Shield className={`h-5 w-5 mr-2 ${pet.medical_record.vaccinated ? 'text-green-600' : 'text-gray-400'}`} />
                      <span className={pet.medical_record.vaccinated ? 'text-green-600' : 'text-gray-600'}>
                        {pet.medical_record.vaccinated ? 'Vaccinated' : 'Not Vaccinated'}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Shield className={`h-5 w-5 mr-2 ${pet.medical_record.neutered ? 'text-green-600' : 'text-gray-400'}`} />
                      <span className={pet.medical_record.neutered ? 'text-green-600' : 'text-gray-600'}>
                        {pet.medical_record.neutered ? 'Neutered/Spayed' : 'Not Neutered/Spayed'}
                      </span>
                    </div>
                    {pet.medical_record.health_notes && (
                      <p className="text-gray-600 text-sm mt-2">
                        <strong>Health Notes:</strong> {pet.medical_record.health_notes}
                      </p>
                    )}
                    {pet.medical_record.last_checkup_date && (
                      <p className="text-gray-600 text-sm">
                        <strong>Last Checkup:</strong> {new Date(pet.medical_record.last_checkup_date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Shelter Information */}
              {pet.shelter && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Shelter Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">{pet.shelter.name}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {pet.shelter.address}
                      </div>
                      {pet.shelter.phone && (
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-2" />
                          {pet.shelter.phone}
                        </div>
                      )}
                      {pet.shelter.email && (
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-2" />
                          {pet.shelter.email}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Adoption Button */}
              <div className="border-t pt-6">
                {pet.status === 'available' ? (
                  hasRequestedAdoption ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-yellow-600 mr-2" />
                        <span className="text-yellow-800">You have already submitted an adoption request for this pet.</span>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={handleAdoptionRequest}
                      disabled={submittingAdoption || !isAuthenticated}
                      className="w-full btn btn-primary disabled:opacity-50 flex items-center justify-center"
                    >
                      {submittingAdoption ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          {isAuthenticated ? 'Submit Adoption Request' : 'Login to Adopt'}
                        </>
                      )}
                    </button>
                  )
                ) : pet.status === 'pending' ? (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-yellow-600 mr-2" />
                      <span className="text-yellow-800">This pet is currently pending adoption.</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="text-gray-800">This pet has been adopted.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PetDetails
