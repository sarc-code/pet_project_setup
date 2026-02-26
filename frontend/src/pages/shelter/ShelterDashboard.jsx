import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Heart, 
  Plus, 
  Users, 
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Dog
} from 'lucide-react'
import LoadingSpinner from '../../components/LoadingSpinner'
import { petsAPI, adoptionAPI } from '../../services/api'

const ShelterDashboard = () => {
  const { user } = useAuth()
  const [pets, setPets] = useState([])
  const [adoptionRequests, setAdoptionRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalPets: 0,
    availablePets: 0,
    pendingRequests: 0,
    approvedRequests: 0
  })

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [petsResponse, requestsResponse] = await Promise.all([
        petsAPI.getMyPets(),
        adoptionAPI.getShelterRequests()
      ])
      
      const petsData = petsResponse.data.pets || []
      const requestsData = requestsResponse.data.requests || []
      
      setPets(petsData)
      setAdoptionRequests(requestsData)
      
      setStats({
        totalPets: petsData.length,
        availablePets: petsData.filter(p => p.status === 'available').length,
        pendingRequests: requestsData.filter(r => r.status === 'pending').length,
        approvedRequests: requestsData.filter(r => r.status === 'approved').length
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Shelter Dashboard
          </h1>
          <p className="text-gray-600">Manage your pets and adoption requests</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <Link to="/shelter/add-pet" className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add New Pet
            </Link>
            <Link to="/shelter/requests" className="btn btn-secondary">
              <Users className="h-4 w-4 mr-2" />
              View All Requests
            </Link>
            <Link to="/browse-pets" className="btn btn-secondary">
              <Dog className="h-4 w-4 mr-2" />
              Browse All Pets
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Dog className="h-8 w-8 text-primary-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Pets</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPets}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-2xl font-bold text-gray-900">{stats.availablePets}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">{stats.approvedRequests}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Pets */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Pets</h2>
            </div>
            <div className="p-6">
              {pets.length === 0 ? (
                <div className="text-center py-8">
                  <Dog className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">No pets added yet</p>
                  <Link to="/shelter/add-pet" className="btn btn-primary">
                    Add Your First Pet
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {pets.slice(0, 5).map((pet) => (
                    <div key={pet.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <Dog className="h-5 w-5 text-primary-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{pet.name}</p>
                          <p className="text-sm text-gray-600">
                            {pet.species} • {pet.breed || 'Mixed'} • {pet.age} years
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          pet.status === 'available' 
                            ? 'bg-green-100 text-green-800'
                            : pet.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {pet.status}
                        </span>
                        <Link
                          to={`/pet/${pet.id}`}
                          className="text-primary-600 hover:text-primary-800"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  ))}
                  {pets.length > 5 && (
                    <Link to="/shelter/my-pets" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                      View all pets →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Recent Adoption Requests */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Adoption Requests</h2>
            </div>
            <div className="p-6">
              {adoptionRequests.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No adoption requests yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {adoptionRequests.slice(0, 5).map((request) => (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getStatusIcon(request.status)}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {request.user?.name} wants to adopt {request.pet?.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {request.user?.email}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Requested: {new Date(request.request_date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                            {request.status}
                          </span>
                          <Link
                            to="/shelter/requests"
                            className="text-primary-600 hover:text-primary-800 text-sm"
                          >
                            Review
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                  {adoptionRequests.length > 5 && (
                    <Link to="/shelter/requests" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                      View all requests →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShelterDashboard
