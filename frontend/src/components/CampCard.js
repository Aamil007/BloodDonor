import React from 'react';
import { Calendar, MapPin, Clock, FileText } from 'lucide-react';

const CampCard = ({ camp }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Time not specified';
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const isPastCamp = new Date(camp.date) < new Date();

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 donor-card ${
      isPastCamp ? 'opacity-75' : ''
    }`}>
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {camp.title}
        </h3>
        <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
          isPastCamp 
            ? 'bg-gray-100 text-gray-600' 
            : 'bg-green-100 text-green-800'
        }`}>
          {isPastCamp ? 'Completed' : 'Upcoming'}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3">
        {/* Date */}
        <div className="flex items-start">
          <Calendar className="w-4 h-4 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-900">
              {formatDate(camp.date)}
            </p>
          </div>
        </div>

        {/* Time */}
        {camp.time && (
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-gray-500 mr-3 flex-shrink-0" />
            <p className="text-sm text-gray-600">
              {formatTime(camp.time)}
            </p>
          </div>
        )}

        {/* Venue */}
        <div className="flex items-start">
          <MapPin className="w-4 h-4 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-600">
              {camp.venue}
            </p>
          </div>
        </div>

        {/* Notes */}
        {camp.notes && (
          <div className="flex items-start">
            <FileText className="w-4 h-4 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600">
                {camp.notes}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer with creation date */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Added on {new Date(camp.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default CampCard;