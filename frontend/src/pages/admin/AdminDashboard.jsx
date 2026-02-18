import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Users, 
  Home, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Shield,
  AlertCircle,
  Activity
} from 'lucide-react'
import LoadingSpinner from '../../components/LoadingSpinner'
import { usersAPI, sheltersAPI } from '../../services/api'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalShelters: 0,
    verifiedShelters: 0,
    pendingVerifications: 0,
    recentUsers: [],
    recentShelters: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminStats()
  }, [])

  const fetchAdminStats = async () => {
    try {
      const [usersResponse, sheltersResponse] = await Promise.all([
        usersAPI.getAll(),
        sheltersAPI.getAllForAdmin()
      ])
      
      const users = usersResponse.data.users || []
      const shelters = sheltersResponse.data.shelters || []
      
      setStats({
        totalUsers: users.length,
        totalShelters: shelters.length,
        verifiedShelters: shelters.filter(s => s.verified).length,
        pendingVerifications: shelters.filter(s => !s.verified).length,
        recentUsers: users.slice(0, 5),
        recentShelters: shelters.slice(0, 5)
      })
    } catch (error) {
      console.error('Error fetching admin stats:', error)
    } finally {
      setLoading(false)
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
            Admin Dashboard
          </h1>
          <p className="text-gray-600">System overview and management</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <Link to="/admin/users" className="btn btn-primary">
              <Users className="h-4 w-4 mr-2" />
              Manage Users
            </Link>
            <Link to="/admin/shelters" className="btn btn-secondary">
              <Home className="h-4 w-4 mr-2" />
              Manage Shelters
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Home className="h-8 w-8 text-primary-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Shelters</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalShelters}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Verified</p>
                <p className="text-2xl font-bold text-gray-900">{stats.verifiedShelters}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingVerifications}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Users */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Users</h2>
            </div>
            <div className="p-6">
              {stats.recentUsers.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No users registered yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {stats.recentUsers.map((userItem) => (
                    <div key={userItem.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5 text-gray-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{userItem.name}</p>
                          <p className="text-sm text-gray-600">{userItem.email}</p>
                          <p className="text-xs text-gray-500">
                            Role: <span className="capitalize">{userItem.role}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          userItem.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800'
                            : userItem.role === 'shelter'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {userItem.role}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Shelters */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Shelters</h2>
            </div>
            <div className="p-6">
              {stats.recentShelters.length === 0 ? (
                <div className="text-center py-8">
                  <Home className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">No shelters registered yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {stats.recentShelters.map((shelter) => (
                    <div key={shelter.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <Home className="h-5 w-5 text-primary-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{shelter.name}</p>
                          <p className="text-sm text-gray-600">{shelter.email}</p>
                          <p className="text-xs text-gray-500">
                            Joined: {new Date(shelter.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          shelter.verified 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {shelter.verified ? 'Verified' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="border-b border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900">System Overview</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Activity className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">System Status</h3>
                <p className="text-sm text-gray-600">All systems operational</p>
              </div>
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">Growth</h3>
                <p className="text-sm text-gray-600">Steady user adoption</p>
              </div>
              <div className="text-center">
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">Security</h3>
                <p className="text-sm text-gray-600">All security measures active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
