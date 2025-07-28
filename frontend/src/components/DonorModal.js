import React, { useState, useEffect } from 'react';
import { X, User, Phone, Droplet, Calendar } from 'lucide-react';

const DonorModal = ({ donor, bloodGroups, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    secondaryNumber: '',
    bloodGroup: '',
    lastDonationDate: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (donor) {
      setFormData({
        fullName: donor.fullName || '',
        mobileNumber: donor.mobileNumber || '',
        secondaryNumber: donor.secondaryNumber || '',
        bloodGroup: donor.bloodGroup || '',
        lastDonationDate: donor.lastDonationDate || ''
      });
    }
  }, [donor]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobileNumber.replace(/\s/g, ''))) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }
    
    if (formData.secondaryNumber && !/^\d{10}$/.test(formData.secondaryNumber.replace(/\s/g, ''))) {
      newErrors.secondaryNumber = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const cleanedData = {
        ...formData,
        fullName: formData.fullName.trim(),
        mobileNumber: formData.mobileNumber.replace(/\s/g, ''),
        secondaryNumber: formData.secondaryNumber.replace(/\s/g, ''),
      };

      if (donor) {
        await onSave(donor.id, cleanedData);
      } else {
        await onSave(cleanedData);
      }
    } catch (error) {
      console.error('Error saving donor:', error);
    }
    setLoading(false);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 modal-overlay">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full modal-content">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {donor ? 'Edit Donor' : 'Add New Donor'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Full Name */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 mr-2" />
              Full Name *
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.fullName ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter full name"
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Primary Mobile */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Phone className="w-4 h-4 mr-2" />
              Primary Mobile Number *
            </label>
            <input
              type="tel"
              value={formData.mobileNumber}
              onChange={(e) => handleChange('mobileNumber', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.mobileNumber ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="10-digit mobile number"
            />
            {errors.mobileNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.mobileNumber}</p>
            )}
          </div>

          {/* Secondary Mobile */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Phone className="w-4 h-4 mr-2" />
              Secondary Mobile Number
            </label>
            <input
              type="tel"
              value={formData.secondaryNumber}
              onChange={(e) => handleChange('secondaryNumber', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.secondaryNumber ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="10-digit mobile number (optional)"
            />
            {errors.secondaryNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.secondaryNumber}</p>
            )}
          </div>

          {/* Blood Group */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Droplet className="w-4 h-4 mr-2" />
              Blood Group *
            </label>
            <select
              value={formData.bloodGroup}
              onChange={(e) => handleChange('bloodGroup', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.bloodGroup ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Select blood group</option>
              {bloodGroups.map(group => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
            {errors.bloodGroup && (
              <p className="text-red-500 text-xs mt-1">{errors.bloodGroup}</p>
            )}
          </div>

          {/* Last Donation Date */}
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 mr-2" />
              Last Donation Date
            </label>
            <input
              type="date"
              value={formData.lastDonationDate}
              onChange={(e) => handleChange('lastDonationDate', e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty if this is a new donor
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : (donor ? 'Update' : 'Add Donor')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonorModal;