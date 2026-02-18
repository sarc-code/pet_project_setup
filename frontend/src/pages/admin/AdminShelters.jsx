import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { 
  Home, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Search,
  Filter,
  Shield
} from 'lucide-react'
import LoadingSpinner from '../../components/LoadingSpinner'
import { sheltersAPI } from '../../services/api'

const AdminShelters = () => {
  const [shelters, setShelters] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    fetchShelters()
  }, [])

  const fetchShelters = async () => {
    try {
      const response = await sheltersAPI.getAllForAdmin()
      setShelters(response.data.shelters || [])
    } catch (error) {
      console.error('Error fetching shelters:', error)
      toast.error('Failed to fetch shelters')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyShelter = async (shelterId) => {
    try {
      await sheltersAPI.verify(shelterId)
      toast.success('Shelter verified successfully!')
      fetchShelters()
    } catch (error) {
      toast.error('Failed to verify shelter')
    }
  }

  const filteredShelters = shelters.filter(shelter => {
    const matchesSearch = shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shelter.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'verified' && shelter.verified) ||
                         (filterStatus === 'pending' && !shelter.verified)
    
    return matchesSearch && matchesFilter
  })

  const getStatusIcon = (verified) => {
    return verified ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <Clock className="h-5 w-5 text-yellow-600" />
    )
  }

  const getStatusColor = (verified) => {
    return verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shelter Management</h1>
          <p className="text-gray-600">Verify and manage all registered shelters</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Shelters</p>
                <p className="text-2xl font-bold text-gray-900">{shelters.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Verified</p>
                <p className="text-2xl font-bold text-gray-900">
                  {shelters.filter(s => s.verified).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Verification</p>
                <p className="text-2xl font-bold text-gray-900">
                  {shelters.filter(s => !s.verified).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search shelters by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input"
              >
                <option value="all">All Shelters</option>
                <option value="verified">Verified</option>
                <option value="pending">Pending Verification</option>
              </select>
            </div>
          </div>
        </div>

        {/* Shelters List */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            {filteredShelters.length === 0 ? (
              <div className="text-center py-12">
                <Home className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No shelters found</h3>
                <p className="text-gray-600">
                  {searchTerm || filterStatus !== 'all' 
                    ? 'Try adjusting your search or filter criteria' 
                    : 'No shelters have registered yet'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredShelters.map((shelter) => (
                  <div key={shelter.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <Home className="h-6 w-6 text-primary-600" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-medium text-gray-900">{shelter.name}</h3>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(shelter.verified)}
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(shelter.verified)}`}>
                                {shelter.verified ? 'Verified' : 'Pending Verification'}
                              </span>
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <span className="font-medium mr-2">Email:</span>
                              <span>{shelter.email}</span>
                            </div>
                            {shelter.phone && (
                              <div className="flex items-center">
                                <span className="font-medium mr-2">Phone:</span>
                                <span>{shelter.phone}</span>
                              </div>
                            )}
                            <div className="flex items-center">
                              <span className="font-medium mr-2">Address:</span>
                              <span>{shelter.address}</span>
                            </div>
                            {shelter.description && (
                              <div className="mt-2">
                                <span className="font-medium">Description:</span>
                                <p className="mt-1 text-gray-600">{shelter.description}</p>
                              </div>
                            )}
                          </div>
                          
                          <div className="mt-3 text-xs text-gray-500">
                            <span>Registered: {new Date(shelter.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {!shelter.verified && (
                          <button
                            onClick={() => handleVerifyShelter(shelter.id)}
                            className="btn btn-primary flex items-center"
                          >
                            <Shield className="h-4 w-4 mr-2" />
                            Verify Shelter
                          </button>
                        )}
                        <button className="btn btn-secondary">
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminShelters
