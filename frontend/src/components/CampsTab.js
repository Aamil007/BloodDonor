import React from 'react';
import { Plus, Calendar, MapPin, FileText } from 'lucide-react';
import CampCard from './CampCard';
import CampModal from './CampModal';

const CampsTab = ({ camps, showAddCamp, setShowAddCamp, addCamp }) => {
  // Sort camps by date (latest first)
  const sortedCamps = [...camps].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Donation Camps ({camps.length})
        </h2>
        <button
          onClick={() => setShowAddCamp(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Camp
        </button>
      </div>

      {/* Camps List */}
      {sortedCamps.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No donation camps yet</p>
          <p className="text-gray-400">Add your first camp to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCamps.map(camp => (
            <CampCard key={camp.id} camp={camp} />
          ))}
        </div>
      )}

      {/* Add Camp Modal */}
      {showAddCamp && (
        <CampModal
          onSave={addCamp}
          onClose={() => setShowAddCamp(false)}
        />
      )}
    </div>
  );
};

export default CampsTab;