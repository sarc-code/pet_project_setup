import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, MapPin, Calendar } from 'lucide-react'

const PetCard = ({ pet }) => {
  const imageUrl = pet.images?.[0]?.image_url || '/placeholder-pet.jpg'
  
  return (
    <div className="card hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={imageUrl}
          alt={pet.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = '/placeholder-pet.jpg'
          }}
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            pet.status === 'available' 
              ? 'bg-green-100 text-green-800'
              : pet.status === 'pending'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {pet.status}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{pet.name}</h3>
          <button className="text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="h-5 w-5" />
          </button>
        </div>
        
        <div className="space-y-1 text-sm text-gray-600 mb-3">
          <div className="flex items-center">
            <span className="font-medium mr-2">Species:</span>
            <span className="capitalize">{pet.species}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium mr-2">Breed:</span>
            <span className="capitalize">{pet.breed || 'Mixed'}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium mr-2">Age:</span>
            <span>{pet.age} years</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium mr-2">Size:</span>
            <span className="capitalize">{pet.size}</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium mr-2">Gender:</span>
            <span className="capitalize">{pet.gender}</span>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{pet.shelter?.address || 'Location not specified'}</span>
        </div>
        
        <Link
          to={`/pet/${pet.id}`}
          className="btn btn-primary w-full text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default PetCard
