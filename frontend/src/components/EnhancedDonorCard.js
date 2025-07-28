import React, { useState } from 'react';
import { Phone, Edit, Trash2, Calendar, User, QrCode, Download } from 'lucide-react';
import QRCode from 'qrcode';

const EnhancedDonorCard = ({ donor, calculateRemainingDays, onEdit, onDelete }) => {
  const [showQR, setShowQR] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  
  const remainingDays = calculateRemainingDays(donor.lastDonationDate);
  
  // Determine eligibility status
  const getEligibilityStatus = () => {
    if (remainingDays === 0) return { status: 'eligible', label: 'Ready to Donate', class: 'badge-eligible' };
    if (remainingDays <= 15) return { status: 'soon', label: `${remainingDays} days left`, class: 'badge-soon' };
    return { status: 'not-eligible', label: `${remainingDays} days left`, class: 'badge-not-eligible' };
  };

  const eligibility = getEligibilityStatus();

  // Generate QR Code
  const generateQR = async () => {
    try {
      const donorData = {
        id: donor.id,
        name: donor.fullName,
        bloodGroup: donor.bloodGroup,
        mobile: donor.mobileNumber,
        lastDonation: donor.lastDonationDate,
        eligible: remainingDays === 0
      };
      
      const dataUrl = await QRCode.toDataURL(JSON.stringify(donorData), {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      setQrDataUrl(dataUrl);
      setShowQR(true);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  // Download QR Code
  const downloadQR = () => {
    if (qrDataUrl) {
      const link = document.createElement('a');
      link.download = `${donor.fullName}-qr-code.png`;
      link.href = qrDataUrl;
      link.click();
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-card p-6 donor-card hover:shadow-hover transition-all duration-300">
        {/* Header with Name and Blood Group */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center mb-3">
              <User className="w-4 h-4 text-gray-500 mr-2" />
              <h3 className="text-lg font-bold text-tntj-black truncate">
                {donor.fullName}
              </h3>
            </div>
            <div className="badge-blood-group px-4 py-2 rounded-full text-sm inline-block">
              {donor.bloodGroup}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-2 ml-3">
            <button
              onClick={generateQR}
              className="touch-target p-2 text-gray-600 hover:text-tntj-green hover:bg-success-50 rounded-full transition-all duration-200"
              title="Generate QR Code"
            >
              <QrCode className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEdit(donor)}
              className="touch-target p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-200"
              title="Edit donor"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(donor.id)}
              className="touch-target p-2 text-gray-600 hover:text-tntj-red hover:bg-red-50 rounded-full transition-all duration-200"
              title="Delete donor"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-3 text-tntj-red" />
            <span className="font-medium text-gray-800">Primary:</span>
            <span className="ml-2 font-mono">{donor.mobileNumber}</span>
          </div>
          {donor.secondaryNumber && (
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="w-4 h-4 mr-3 text-gray-400" />
              <span className="font-medium text-gray-800">Secondary:</span>
              <span className="ml-2 font-mono">{donor.secondaryNumber}</span>
            </div>
          )}
        </div>

        {/* Last Donation & Eligibility */}
        <div className="space-y-3">
          {donor.lastDonationDate && (
            <div className="flex items-center text-sm text-gray-600 pb-3 border-b border-gray-100">
              <Calendar className="w-4 h-4 mr-3 text-tntj-green" />
              <span className="font-medium text-gray-800">Last Donation:</span>
              <span className="ml-2">
                {new Date(donor.lastDonationDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
          )}
          
          {/* Enhanced Eligibility Status */}
          <div className="flex items-center justify-between pt-3">
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full mr-3 ${
                eligibility.status === 'eligible' ? 'bg-success-500' : 
                eligibility.status === 'soon' ? 'bg-warning-500' : 'bg-gray-400'
              }`}></div>
              <span className="text-sm font-semibold text-gray-800">
                {eligibility.label}
              </span>
            </div>
            <div className={`px-3 py-2 rounded-full text-xs font-bold ${eligibility.class}`}>
              {eligibility.status === 'eligible' ? '✅ Ready' : 
               eligibility.status === 'soon' ? '⚠️ Soon' : '❌ Waiting'}
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 modal-overlay">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full modal-content">
            <div className="p-6 text-center">
              <h3 className="text-lg font-bold text-tntj-black mb-4">
                {donor.fullName} - QR Code
              </h3>
              
              <div className="qr-code-container mb-4 mx-auto max-w-48">
                {qrDataUrl && (
                  <img src={qrDataUrl} alt="Donor QR Code" className="w-full h-auto" />
                )}
              </div>
              
              <div className="text-sm text-gray-600 mb-4 space-y-1">
                <p><span className="font-medium">Blood Group:</span> {donor.bloodGroup}</p>
                <p><span className="font-medium">Mobile:</span> {donor.mobileNumber}</p>
                <p><span className="font-medium">Status:</span> 
                  <span className={`ml-2 px-2 py-1 rounded text-xs ${eligibility.class}`}>
                    {eligibility.label}
                  </span>
                </p>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowQR(false)}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={downloadQR}
                  className="flex-1 px-4 py-2 tntj-green-gradient text-white rounded-lg hover:opacity-90 transition-all duration-200 flex items-center justify-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnhancedDonorCard;