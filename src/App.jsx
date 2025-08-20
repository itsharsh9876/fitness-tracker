import React, { useState, useEffect } from 'react';
import { Plus, Activity, Calendar, TrendingUp, Timer, Target, Zap, User } from 'lucide-react';

const FitnessTracker = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [workouts, setWorkouts] = useState([
    {
      id: 1,
      type: 'Running',
      duration: 30,
      calories: 300,
      date: '2024-08-19',
      notes: 'Morning jog in the park'
    },
    {
      id: 2,
      type: 'Weight Training',
      duration: 45,
      calories: 250,
      date: '2024-08-18',
      notes: 'Upper body workout'
    },
    {
      id: 3,
      type: 'Cycling',
      duration: 60,
      calories: 450,
      date: '2024-08-17',
      notes: 'Evening ride'
    }
  ]);
  
  const [goals, setGoals] = useState({
    weeklyWorkouts: 5,
    weeklyCalories: 2000,
    weeklyDuration: 300
  });
  
  const [newWorkout, setNewWorkout] = useState({
    type: '',
    duration: '',
    calories: '',
    notes: ''
  });
  
  const [showAddForm, setShowAddForm] = useState(false);

  // Calculate stats
  const thisWeekWorkouts = workouts.filter(workout => {
    const workoutDate = new Date(workout.date);
    const today = new Date();
    const weekStart = new Date(today.setDate(today.getDate() - today.getDay()));
    return workoutDate >= weekStart;
  });

  const totalWorkouts = thisWeekWorkouts.length;
  const totalCalories = thisWeekWorkouts.reduce((sum, workout) => sum + workout.calories, 0);
  const totalDuration = thisWeekWorkouts.reduce((sum, workout) => sum + workout.duration, 0);

  const handleAddWorkout = () => {
    if (newWorkout.type && newWorkout.duration && newWorkout.calories) {
      const workout = {
        id: Date.now(),
        ...newWorkout,
        duration: parseInt(newWorkout.duration),
        calories: parseInt(newWorkout.calories),
        date: new Date().toISOString().split('T')[0]
      };
      setWorkouts([workout, ...workouts]);
      setNewWorkout({ type: '', duration: '', calories: '', notes: '' });
      setShowAddForm(false);
    }
  };

  const workoutTypes = ['Running', 'Weight Training', 'Cycling', 'Swimming', 'Yoga', 'HIIT', 'Walking'];

  const StatCard = ({ icon: Icon, title, value, target, unit, color }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{borderLeftColor: color}}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}{unit}</p>
          {target && (
            <p className="text-sm text-gray-500">Goal: {target}{unit}</p>
          )}
        </div>
        <div className="p-3 rounded-full" style={{backgroundColor: color + '20'}}>
          <Icon className="w-6 h-6" style={{color: color}} />
        </div>
      </div>
      {target && (
        <div className="mt-4">
          <div className="bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${Math.min((value / target) * 100, 100)}%`,
                backgroundColor: color
              }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {Math.round((value / target) * 100)}% of weekly goal
          </p>
        </div>
      )}
    </div>
  );

  const TabButton = ({ id, label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg' 
          : 'bg-white text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">FitTracker</h1>
          <p className="text-gray-600">Track your fitness journey and achieve your goals</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 bg-gray-100 p-2 rounded-xl">
            <TabButton 
              id="dashboard" 
              label="Dashboard" 
              icon={Activity} 
              isActive={activeTab === 'dashboard'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="workouts" 
              label="Workouts" 
              icon={Timer} 
              isActive={activeTab === 'workouts'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="progress" 
              label="Progress" 
              icon={TrendingUp} 
              isActive={activeTab === 'progress'} 
              onClick={setActiveTab} 
            />
            <TabButton 
              id="goals" 
              label="Goals" 
              icon={Target} 
              isActive={activeTab === 'goals'} 
              onClick={setActiveTab} 
            />
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                icon={Timer}
                title="Weekly Workouts"
                value={totalWorkouts}
                target={goals.weeklyWorkouts}
                unit=""
                color="#3B82F6"
              />
              <StatCard
                icon={Zap}
                title="Calories Burned"
                value={totalCalories}
                target={goals.weeklyCalories}
                unit=" cal"
                color="#EF4444"
              />
              <StatCard
                icon={Activity}
                title="Total Duration"
                value={totalDuration}
                target={goals.weeklyDuration}
                unit=" min"
                color="#10B981"
              />
            </div>

            {/* Recent Workouts */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Workouts</h3>
              <div className="space-y-3">
                {workouts.slice(0, 5).map(workout => (
                  <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Activity className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{workout.type}</p>
                        <p className="text-sm text-gray-500">{workout.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{workout.duration} min</p>
                      <p className="text-sm text-gray-500">{workout.calories} cal</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Workouts Tab */}
        {activeTab === 'workouts' && (
          <div className="space-y-6">
            {/* Add Workout Button */}
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Your Workouts</h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Add Workout</span>
              </button>
            </div>

            {/* Add Workout Form */}
            {showAddForm && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Workout</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Workout Type</label>
                    <select
                      value={newWorkout.type}
                      onChange={(e) => setNewWorkout({...newWorkout, type: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select workout type</option>
                      {workoutTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      value={newWorkout.duration}
                      onChange={(e) => setNewWorkout({...newWorkout, duration: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="30"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Calories Burned</label>
                    <input
                      type="number"
                      value={newWorkout.calories}
                      onChange={(e) => setNewWorkout({...newWorkout, calories: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="250"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes (optional)</label>
                    <input
                      type="text"
                      value={newWorkout.notes}
                      onChange={(e) => setNewWorkout({...newWorkout, notes: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Morning run in the park"
                    />
                  </div>
                  <div className="md:col-span-2 flex space-x-3">
                    <button
                      onClick={handleAddWorkout}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Add Workout
                    </button>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Workouts List */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="space-y-4">
                {workouts.map(workout => (
                  <div key={workout.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <Activity className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{workout.type}</h4>
                          <p className="text-gray-500">{workout.date}</p>
                          {workout.notes && <p className="text-sm text-gray-600 italic">{workout.notes}</p>}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">{workout.duration} min</p>
                        <p className="text-red-600 font-medium">{workout.calories} cal burned</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Workouts:</span>
                    <span className="font-bold">{totalWorkouts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Calories Burned:</span>
                    <span className="font-bold text-red-600">{totalCalories} cal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Duration:</span>
                    <span className="font-bold text-green-600">{totalDuration} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average per Workout:</span>
                    <span className="font-bold">{totalWorkouts ? Math.round(totalDuration / totalWorkouts) : 0} min</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Workout Distribution</h3>
                <div className="space-y-3">
                  {workoutTypes.map(type => {
                    const count = workouts.filter(w => w.type === type).length;
                    const percentage = workouts.length ? (count / workouts.length) * 100 : 0;
                    return (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-gray-600">{type}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{width: `${percentage}%`}}
                            />
                          </div>
                          <span className="text-sm font-medium w-8">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Goals</h2>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Targets</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Workouts</label>
                  <input
                    type="number"
                    value={goals.weeklyWorkouts}
                    onChange={(e) => setGoals({...goals, weeklyWorkouts: parseInt(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    max="14"
                  />
                  <p className="text-sm text-gray-500 mt-1">Current: {totalWorkouts}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Calories</label>
                  <input
                    type="number"
                    value={goals.weeklyCalories}
                    onChange={(e) => setGoals({...goals, weeklyCalories: parseInt(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="100"
                    step="100"
                  />
                  <p className="text-sm text-gray-500 mt-1">Current: {totalCalories}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Duration (min)</label>
                  <input
                    type="number"
                    value={goals.weeklyDuration}
                    onChange={(e) => setGoals({...goals, weeklyDuration: parseInt(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="30"
                    step="30"
                  />
                  <p className="text-sm text-gray-500 mt-1">Current: {totalDuration}</p>
                </div>
              </div>
            </div>

            {/* Goal Progress */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Goal Progress</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Workouts</span>
                    <span className="font-medium">{totalWorkouts} / {goals.weeklyWorkouts}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{width: `${Math.min((totalWorkouts / goals.weeklyWorkouts) * 100, 100)}%`}}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Calories</span>
                    <span className="font-medium">{totalCalories} / {goals.weeklyCalories}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-red-500 h-3 rounded-full transition-all duration-500"
                      style={{width: `${Math.min((totalCalories / goals.weeklyCalories) * 100, 100)}%`}}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium">{totalDuration} / {goals.weeklyDuration} min</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full transition-all duration-500"
                      style={{width: `${Math.min((totalDuration / goals.weeklyDuration) * 100, 100)}%`}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FitnessTracker;