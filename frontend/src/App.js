import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { Plus, Users, Calendar, Heart, Phone, Edit, Trash2, Filter, Menu, X } from 'lucide-react';
import EnhancedDashboard from './components/EnhancedDashboard';
import EnhancedDonorCard from './components/EnhancedDonorCard';
import DonorModal from './components/DonorModal';
import CampsTab from './components/CampsTab';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [donors, setDonors] = useState([]);
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddDonor, setShowAddDonor] = useState(false);
  const [showAddCamp, setShowAddCamp] = useState(false);
  const [editingDonor, setEditingDonor] = useState(null);
  const [filterBloodGroup, setFilterBloodGroup] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Blood group options
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Fetch donors from Firebase
  const fetchDonors = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'donors'));
      const donorsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDonors(donorsData);
    } catch (error) {
      console.error('Error fetching donors:', error);
    }
  };

  // Fetch camps from Firebase
  const fetchCamps = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'camps'));
      const campsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCamps(campsData);
    } catch (error) {
      console.error('Error fetching camps:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchDonors(), fetchCamps()]);
      setLoading(false);
    };
    loadData();
  }, []);

  // Calculate days until next eligible donation
  const calculateRemainingDays = (lastDonationDate) => {
    if (!lastDonationDate) return 0;
    const lastDate = new Date(lastDonationDate);
    const nextEligibleDate = new Date(lastDate.getTime() + (90 * 24 * 60 * 60 * 1000));
    const today = new Date();
    const diffTime = nextEligibleDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  // Add new donor
  const addDonor = async (donorData) => {
    try {
      await addDoc(collection(db, 'donors'), {
        ...donorData,
        createdAt: new Date().toISOString()
      });
      await fetchDonors();
      setShowAddDonor(false);
    } catch (error) {
      console.error('Error adding donor:', error);
    }
  };

  // Update donor
  const updateDonor = async (donorId, donorData) => {
    try {
      const donorRef = doc(db, 'donors', donorId);
      await updateDoc(donorRef, {
        ...donorData,
        updatedAt: new Date().toISOString()
      });
      await fetchDonors();
      setEditingDonor(null);
    } catch (error) {
      console.error('Error updating donor:', error);
    }
  };

  // Delete donor
  const deleteDonor = async (donorId) => {
    if (window.confirm('Are you sure you want to delete this donor?')) {
      try {
        await deleteDoc(doc(db, 'donors', donorId));
        await fetchDonors();
      } catch (error) {
        console.error('Error deleting donor:', error);
      }
    }
  };

  // Add new camp
  const addCamp = async (campData) => {
    try {
      await addDoc(collection(db, 'camps'), {
        ...campData,
        createdAt: new Date().toISOString()
      });
      await fetchCamps();
      setShowAddCamp(false);
    } catch (error) {
      console.error('Error adding camp:', error);
    }
  };

  // Filter donors
  const filteredDonors = donors.filter(donor => {
    if (filterBloodGroup && donor.bloodGroup !== filterBloodGroup) return false;
    return true;
  });

  // Get eligible donors
  const eligibleDonors = donors.filter(donor => calculateRemainingDays(donor.lastDonationDate) === 0);

  // Get blood group statistics
  const bloodGroupStats = bloodGroups.map(group => ({
    group,
    count: donors.filter(donor => donor.bloodGroup === group).length
  })).filter(stat => stat.count > 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <img 
            src="https://customer-assets.emergentagent.com/job_lifeflow-donors/artifacts/kb65wtzh_image.png" 
            alt="TNTJ Medical Wing Logo" 
            className="w-32 h-32 mx-auto mb-6 loading-pulse"
          />
          <Heart className="w-8 h-8 text-tntj-red mx-auto mb-4 animate-pulse" />
          <p className="text-xl font-bold text-tntj-black">TNTJ Kanchi Blood</p>
          <p className="text-sm text-gray-600 mt-2">Loading donor management system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <header className="header-gradient shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_lifeflow-donors/artifacts/kb65wtzh_image.png" 
                alt="TNTJ Medical Wing Logo" 
                className="tntj-logo mr-4"
              />
              <div>
                <h1 className="text-xl font-bold text-tntj-black">TNTJ Kanchi Blood</h1>
                <p className="text-sm text-gray-600">Blood Donor Management System</p>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden touch-target p-2 text-gray-600 hover:text-tntj-red transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <NavButton
              active={activeTab === 'dashboard'}
              onClick={() => setActiveTab('dashboard')}
              icon={<Users className="w-4 h-4" />}
              label="Dashboard"
            />
            <NavButton
              active={activeTab === 'donors'}
              onClick={() => setActiveTab('donors')}
              icon={<Heart className="w-4 h-4" />}
              label="Donors"
              count={donors.length}
            />
            <NavButton
              active={activeTab === 'camps'}
              onClick={() => setActiveTab('camps')}
              icon={<Calendar className="w-4 h-4" />}
              label="Camps"
              count={camps.length}
            />
          </div>
          
          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <MobileNavButton
                active={activeTab === 'dashboard'}
                onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
                icon={<Users className="w-5 h-5" />}
                label="Dashboard"
              />
              <MobileNavButton
                active={activeTab === 'donors'}
                onClick={() => { setActiveTab('donors'); setMobileMenuOpen(false); }}
                icon={<Heart className="w-5 h-5" />}
                label="Donors"
                count={donors.length}
              />
              <MobileNavButton
                active={activeTab === 'camps'}
                onClick={() => { setActiveTab('camps'); setMobileMenuOpen(false); }}
                icon={<Calendar className="w-5 h-5" />}
                label="Camps"
                count={camps.length}
              />
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <EnhancedDashboard
            donors={donors} 
            camps={camps} 
            eligibleDonors={eligibleDonors}
            bloodGroupStats={bloodGroupStats}
          />
        )}
        
        {activeTab === 'donors' && (
          <DonorsTab
            donors={filteredDonors}
            showAddDonor={showAddDonor}
            setShowAddDonor={setShowAddDonor}
            editingDonor={editingDonor}
            setEditingDonor={setEditingDonor}
            addDonor={addDonor}
            updateDonor={updateDonor}
            deleteDonor={deleteDonor}
            calculateRemainingDays={calculateRemainingDays}
            bloodGroups={bloodGroups}
            filterBloodGroup={filterBloodGroup}
            setFilterBloodGroup={setFilterBloodGroup}
          />
        )}
        
        {activeTab === 'camps' && (
          <CampsTab
            camps={camps}
            showAddCamp={showAddCamp}
            setShowAddCamp={setShowAddCamp}
            addCamp={addCamp}
          />
        )}
      </main>
    </div>
  );
};

// Dashboard Component
const DashboardTab = ({ donors, camps, eligibleDonors, bloodGroupStats }) => (
  <div className="space-y-6">
    {/* Statistics Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <Users className="w-8 h-8 text-primary-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Donors</p>
            <p className="text-2xl font-bold text-gray-900">{donors.length}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <Heart className="w-8 h-8 text-green-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Eligible Now</p>
            <p className="text-2xl font-bold text-gray-900">{eligibleDonors.length}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <Calendar className="w-8 h-8 text-blue-600" />
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Camps</p>
            <p className="text-2xl font-bold text-gray-900">{camps.length}</p>
          </div>
        </div>
      </div>
    </div>

    {/* Blood Group Distribution */}
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Blood Group Distribution</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {bloodGroupStats.map(stat => (
          <div key={stat.group} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-primary-600">{stat.group}</div>
            <div className="text-2xl font-bold text-gray-900">{stat.count}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Eligible Donors */}
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Eligible Donors</h3>
      {eligibleDonors.length === 0 ? (
        <p className="text-gray-500">No donors are currently eligible for donation.</p>
      ) : (
        <div className="space-y-3">
          {eligibleDonors.map(donor => (
            <div key={donor.id} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{donor.fullName}</p>
                <p className="text-sm text-gray-600">{donor.bloodGroup} • {donor.mobileNumber}</p>
              </div>
              <div className="text-green-600 font-medium">
                Ready to Donate
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

// Donors Tab Component (will be continued in next file)
const DonorsTab = ({ 
  donors, 
  showAddDonor, 
  setShowAddDonor, 
  editingDonor, 
  setEditingDonor,
  addDonor, 
  updateDonor, 
  deleteDonor, 
  calculateRemainingDays,
  bloodGroups,
  filterBloodGroup,
  setFilterBloodGroup
}) => (
  <div className="space-y-6">
    {/* Header with Add Button and Filter */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <h2 className="text-2xl font-bold text-gray-900">Donors ({donors.length})</h2>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <select
          value={filterBloodGroup}
          onChange={(e) => setFilterBloodGroup(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All Blood Groups</option>
          {bloodGroups.map(group => (
            <option key={group} value={group}>{group}</option>
          ))}
        </select>
        <button
          onClick={() => setShowAddDonor(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Donor
        </button>
      </div>
    </div>

    {/* Donors List */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {donors.map(donor => (
        <DonorCard
          key={donor.id}
          donor={donor}
          calculateRemainingDays={calculateRemainingDays}
          onEdit={setEditingDonor}
          onDelete={deleteDonor}
        />
      ))}
    </div>

    {donors.length === 0 && (
      <div className="text-center py-12">
        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No donors found</p>
        <p className="text-gray-400">Add your first donor to get started</p>
      </div>
    )}

    {/* Add/Edit Donor Modal */}
    {(showAddDonor || editingDonor) && (
      <DonorModal
        donor={editingDonor}
        bloodGroups={bloodGroups}
        onSave={editingDonor ? updateDonor : addDonor}
        onClose={() => {
          setShowAddDonor(false);
          setEditingDonor(null);
        }}
      />
    )}
  </div>
);

// Continue with remaining components...
export default App;