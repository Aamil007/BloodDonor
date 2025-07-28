import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Calendar, Heart, Clock, TrendingUp, MapPin, UserCheck } from 'lucide-react';

const EnhancedDashboard = ({ donors, camps, eligibleDonors, bloodGroupStats }) => {
  // Calculate eligibility timeline (next 30 days)
  const getEligibilityTimeline = () => {
    const timeline = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const eligibleCount = donors.filter(donor => {
        if (!donor.lastDonationDate) return false;
        const lastDate = new Date(donor.lastDonationDate);
        const eligibleDate = new Date(lastDate.getTime() + (90 * 24 * 60 * 60 * 1000));
        return eligibleDate.toDateString() === date.toDateString();
      }).length;
      
      timeline.push({
        day: dayName,
        date: date.getDate(),
        eligible: eligibleCount
      });
    }
    return timeline;
  };

  const eligibilityTimeline = getEligibilityTimeline();
  
  // Calculate next 15 days eligible
  const next15DaysEligible = donors.filter(donor => {
    if (!donor.lastDonationDate) return false;
    const lastDate = new Date(donor.lastDonationDate);
    const eligibleDate = new Date(lastDate.getTime() + (90 * 24 * 60 * 60 * 1000));
    const today = new Date();
    const diffTime = eligibleDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 15;
  }).length;

  // TNTJ Color palette for charts
  const TNTJ_COLORS = ['#E60000', '#2D6B27', '#f59e0b', '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  // Weekly activity summary
  const weeklyActivity = [
    { day: 'Mon', donors: 2, camps: 0 },
    { day: 'Tue', donors: 1, camps: 1 },
    { day: 'Wed', donors: 3, camps: 0 },
    { day: 'Thu', donors: 0, camps: 0 },
    { day: 'Fri', donors: 1, camps: 1 },
    { day: 'Sat', donors: 4, camps: 2 },
    { day: 'Sun', donors: 2, camps: 1 }
  ];

  const upcomingCamps = camps.filter(camp => new Date(camp.date) >= new Date()).slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Users className="w-8 h-8 text-tntj-red" />}
          title="Total Donors"
          value={donors.length}
          gradient="tntj-gradient"
          textColor="text-white"
        />
        
        <StatCard
          icon={<Heart className="w-8 h-8 text-success-600" />}
          title="Eligible Now"
          value={eligibleDonors.length}
          gradient="tntj-green-gradient"
          textColor="text-white"
        />
        
        <StatCard
          icon={<Clock className="w-8 h-8 text-warning-600" />}
          title="Next 15 Days"
          value={next15DaysEligible}
          bgColor="bg-gradient-to-br from-warning-500 to-warning-600"
          textColor="text-white"
        />
        
        <StatCard
          icon={<Calendar className="w-8 h-8 text-blue-600" />}
          title="Total Camps"
          value={camps.length}
          bgColor="bg-gradient-to-br from-blue-500 to-blue-600"
          textColor="text-white"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Blood Group Pie Chart */}
        <div className="chart-container">
          <h3 className="text-lg font-bold text-tntj-black mb-4 flex items-center">
            <div className="w-3 h-3 bg-tntj-red rounded-full mr-3"></div>
            Blood Group Distribution
          </h3>
          {bloodGroupStats.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bloodGroupStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ group, percent }) => `${group}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {bloodGroupStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TNTJ_COLORS[index % TNTJ_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} donors`, name]} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              No blood group data available
            </div>
          )}
        </div>

        {/* Eligibility Timeline */}
        <div className="chart-container">
          <h3 className="text-lg font-bold text-tntj-black mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 text-tntj-green mr-3" />
            Eligibility Timeline (30 Days)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={eligibilityTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <Tooltip 
                formatter={(value) => [`${value} donors`, 'Becoming Eligible']}
                labelFormatter={(label) => `Day ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="eligible" 
                stroke="#E60000" 
                strokeWidth={3}
                dot={{ fill: '#E60000', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#E60000', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Camps & Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Camps */}
        <div className="chart-container">
          <h3 className="text-lg font-bold text-tntj-black mb-4 flex items-center">
            <MapPin className="w-5 h-5 text-tntj-red mr-3" />
            Upcoming Camps
          </h3>
          {upcomingCamps.length > 0 ? (
            <div className="space-y-4">
              {upcomingCamps.map((camp) => (
                <div 
                  key={camp.id}
                  className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border-l-4 border-tntj-red hover:shadow-md transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-tntj-black">{camp.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(camp.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-gray-500 mt-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {camp.venue}
                      </p>
                    </div>
                    <div className="text-xs bg-tntj-red text-white px-2 py-1 rounded-full">
                      Upcoming
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 text-gray-500">
              <div className="text-center">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No upcoming camps scheduled</p>
              </div>
            </div>
          )}
        </div>

        {/* Weekly Activity Summary */}
        <div className="chart-container">
          <h3 className="text-lg font-bold text-tntj-black mb-4 flex items-center">
            <UserCheck className="w-5 h-5 text-tntj-green mr-3" />
            Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <Tooltip />
              <Bar dataKey="donors" fill="#E60000" name="New Donors" radius={[4, 4, 0, 0]} />
              <Bar dataKey="camps" fill="#2D6B27" name="Camps" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Eligible Donors Section */}
      <div className="chart-container">
        <h3 className="text-lg font-bold text-tntj-black mb-4 flex items-center">
          <Heart className="w-5 h-5 text-tntj-green mr-3" />
          Ready to Donate ({eligibleDonors.length})
        </h3>
        {eligibleDonors.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-lg">No donors are currently eligible</p>
            <p className="text-sm">Check back soon for updates</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {eligibleDonors.map((donor) => (
              <div 
                key={donor.id}
                className="p-4 bg-gradient-to-br from-success-50 to-success-100 border border-success-200 rounded-lg hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-tntj-black">{donor.fullName}</h4>
                    <p className="text-sm text-gray-600">{donor.mobileNumber}</p>
                  </div>
                  <div className="badge-blood-group px-3 py-1 rounded-full text-sm">
                    {donor.bloodGroup}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="badge-eligible px-3 py-1 rounded-full text-xs">
                    ✅ Ready to Donate
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// StatCard component
const StatCard = ({ icon, title, value, gradient, bgColor, textColor }) => {
  const cardClass = gradient || bgColor || "bg-white";
  
  return (
    <div className={`stat-card ${cardClass} p-6`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${textColor || 'text-gray-600'} opacity-90`}>
            {title}
          </p>
          <p className={`stat-number ${textColor || 'text-gray-900'} mt-2`}>
            {value}
          </p>
        </div>
        <div className="ml-4 opacity-80">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;