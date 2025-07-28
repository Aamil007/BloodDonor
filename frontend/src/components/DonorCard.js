import React from 'react';
import { Phone, Edit, Trash2, Calendar, User } from 'lucide-react';

const DonorCard = ({ donor, calculateRemainingDays, onEdit, onDelete }) => {
  const remainingDays = calculateRemainingDays(donor.lastDonationDate);
  const isEligible = remainingDays === 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 donor-card">
      {/* Header with Name and Blood Group */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <User className="w-4 h-4 text-gray-500 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {donor.fullName}
            </h3>
          </div>
          <div className="inline-block px-3 py-1 rounded-full text-sm blood-group-badge">
            {donor.bloodGroup}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-2 ml-2">
          <button
            onClick={() => onEdit(donor)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
            title="Edit donor"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(donor.id)}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
            title="Delete donor"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Phone className="w-4 h-4 mr-2" />
          <span className="font-medium">Primary:</span>
          <span className="ml-1">{donor.mobileNumber}</span>
        </div>
        {donor.secondaryNumber && (
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            <span className="font-medium">Secondary:</span>
            <span className="ml-1">{donor.secondaryNumber}</span>
          </div>
        )}
      </div>

      {/* Last Donation & Eligibility */}
      <div className="space-y-2">
        {donor.lastDonationDate && (
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span className="font-medium">Last Donation:</span>
            <span className="ml-1">
              {new Date(donor.lastDonationDate).toLocaleDateString()}
            </span>
          </div>
        )}
        
        {/* Eligibility Status */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center">
            <span className={`status-dot ${isEligible ? 'status-eligible' : 'status-not-eligible'}`}></span>
            <span className="text-sm font-medium text-gray-700">
              {isEligible ? 'Eligible Now' : `${remainingDays} days remaining`}
            </span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            isEligible ? 'eligible-badge text-white' : 'not-eligible-badge text-white'
          }`}>
            {isEligible ? 'Ready' : 'Waiting'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorCard;