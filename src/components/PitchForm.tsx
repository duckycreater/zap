import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Lightbulb, Target, Users, Wrench, Star, DollarSign, TrendingUp, Calculator, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Pitch, User } from '../types';

interface PitchFormProps {
  onSubmit: (pitch: Pitch) => void;
  user: User;
}

const categories = [
  'Technology', 'Environment', 'Education', 'Health', 'Entertainment', 
  'Social Impact', 'Food & Lifestyle', 'Gaming', 'Art & Design', 'Sports'
];

const PitchForm: React.FC<PitchFormProps> = ({ onSubmit, user }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    targetAudience: '',
    problemSolved: '',
    solution: '',
    uniqueFeature: '',
    revenueProjection: '',
    operationsCost: '',
    benefits: '',
    pointsRequested: 1000,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const pitch: Pitch = {
      id: Date.now().toString(),
      userId: user.id,
      ...formData,
      createdAt: new Date(),
      fundingGoal: formData.pointsRequested,
      currentFunding: 0,
      investors: []
    };

    onSubmit(pitch);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.title && formData.category && formData.description;
      case 2:
        return formData.targetAudience && formData.problemSolved;
      case 3:
        return formData.solution && formData.uniqueFeature;
      case 4:
        return formData.revenueProjection && formData.operationsCost && formData.benefits;
      case 5:
        return formData.pointsRequested > 0;
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (canProceed() && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <Lightbulb className="h-12 w-12 text-duolingo-green mx-auto" />
              <h2 className="text-2xl font-bold text-duolingo-gray-800 font-display">What's Your Big Idea?</h2>
              <p className="text-duolingo-gray-600">Tell us about your amazing concept!</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Pitch Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., EcoBot - The Planet-Saving Robot"
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base"
                >
                  <option value="">Select a category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Quick Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your idea in a few sentences..."
                  rows={4}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <Target className="h-12 w-12 text-duolingo-blue mx-auto" />
              <h2 className="text-2xl font-bold text-duolingo-gray-800 font-display">Who & What?</h2>
              <p className="text-duolingo-gray-600">Define your audience and the problem you're solving</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Target Audience *
                </label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                  placeholder="e.g., Students aged 16-25, Parents with young children, etc."
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  What Problem Does This Solve? *
                </label>
                <textarea
                  value={formData.problemSolved}
                  onChange={(e) => handleInputChange('problemSolved', e.target.value)}
                  placeholder="Explain the problem your idea addresses in detail. Include statistics, examples, and why this problem matters..."
                  rows={6}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <Wrench className="h-12 w-12 text-duolingo-purple mx-auto" />
              <h2 className="text-2xl font-bold text-duolingo-gray-800 font-display">Your Solution</h2>
              <p className="text-duolingo-gray-600">How does your idea work and what makes it special?</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  How Does Your Solution Work? *
                </label>
                <textarea
                  value={formData.solution}
                  onChange={(e) => handleInputChange('solution', e.target.value)}
                  placeholder="Explain in detail how your solution works, the technology or methods involved, implementation steps..."
                  rows={6}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  What Makes It Unique? *
                </label>
                <textarea
                  value={formData.uniqueFeature}
                  onChange={(e) => handleInputChange('uniqueFeature', e.target.value)}
                  placeholder="What's special about your approach? How is it different from existing solutions? What competitive advantages do you have?"
                  rows={5}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <Calculator className="h-12 w-12 text-duolingo-orange mx-auto" />
              <h2 className="text-2xl font-bold text-duolingo-gray-800 font-display">Business Model</h2>
              <p className="text-duolingo-gray-600">Show us the numbers and benefits</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Revenue Projection *
                </label>
                <textarea
                  value={formData.revenueProjection}
                  onChange={(e) => handleInputChange('revenueProjection', e.target.value)}
                  placeholder="How will you make money? Include pricing strategy, revenue streams, projected income over 1-3 years..."
                  rows={4}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Operations Cost *
                </label>
                <textarea
                  value={formData.operationsCost}
                  onChange={(e) => handleInputChange('operationsCost', e.target.value)}
                  placeholder="What are your main costs? Include development, marketing, operations, staff, materials, etc..."
                  rows={4}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                  Key Benefits *
                </label>
                <textarea
                  value={formData.benefits}
                  onChange={(e) => handleInputChange('benefits', e.target.value)}
                  placeholder="What are the main benefits for users, society, and investors? Include social impact, environmental benefits, etc..."
                  rows={4}
                  className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-medium text-base resize-none"
                />
              </div>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <DollarSign className="h-12 w-12 text-duolingo-yellow mx-auto" />
              <h2 className="text-2xl font-bold text-duolingo-gray-800 font-display">Investment Request</h2>
              <p className="text-duolingo-gray-600">How many points are you asking for?</p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-duolingo-green/10 to-duolingo-blue/10 rounded-2xl p-6 border-2 border-duolingo-green/20">
                <h3 className="font-bold text-duolingo-gray-800 mb-4">Points Requested</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">
                      Amount (Points) *
                    </label>
                    <input
                      type="number"
                      value={formData.pointsRequested}
                      onChange={(e) => handleInputChange('pointsRequested', parseInt(e.target.value) || 0)}
                      min="100"
                      max="50000"
                      step="100"
                      className="w-full px-4 py-4 rounded-2xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all font-bold text-lg text-center"
                    />
                    <p className="text-sm text-duolingo-gray-600 mt-2">
                      Typical ranges: Beginner (100-1,000), Intermediate (1,000-10,000), Advanced (10,000+)
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-4 border-2 border-duolingo-gray-100">
                    <h4 className="font-bold text-duolingo-gray-800 mb-2">What will you use the points for?</h4>
                    <ul className="text-sm text-duolingo-gray-600 space-y-1">
                      <li>• Development and prototyping</li>
                      <li>• Marketing and user acquisition</li>
                      <li>• Team building and operations</li>
                      <li>• Technology and infrastructure</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-duolingo-gray-50 rounded-2xl p-6 space-y-4 border-2 border-duolingo-gray-200">
                <h3 className="font-bold text-duolingo-gray-800">Pitch Summary</h3>
                <div className="grid grid-cols-1 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium text-duolingo-gray-600">Title:</span>
                    <span className="text-duolingo-gray-800 font-medium">{formData.title || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-duolingo-gray-600">Category:</span>
                    <span className="text-duolingo-gray-800 font-medium">{formData.category || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-duolingo-gray-600">Target:</span>
                    <span className="text-duolingo-gray-800 font-medium truncate ml-2">{formData.targetAudience || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-duolingo-gray-600">Points:</span>
                    <span className="text-duolingo-gray-800 font-bold">{formData.pointsRequested.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-card-hover p-6 border-4 border-duolingo-gray-100"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-duolingo-gray-600">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm font-bold text-duolingo-green">{Math.round((currentStep / totalSteps) * 100)}%</span>
          </div>
          <div className="w-full bg-duolingo-gray-200 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark h-3 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-4 rounded-2xl font-bold transition-all ${
                currentStep === 1
                  ? 'bg-duolingo-gray-100 text-duolingo-gray-400 cursor-not-allowed'
                  : 'bg-duolingo-gray-200 text-duolingo-gray-700 hover:bg-duolingo-gray-300'
              }`}
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Previous</span>
            </motion.button>

            {currentStep < totalSteps ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                disabled={!canProceed()}
                className={`flex items-center space-x-2 px-6 py-4 rounded-2xl font-bold transition-all ${
                  canProceed()
                    ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover'
                    : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'
                }`}
              >
                <span>Next</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-8 py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all"
              >
                <Send className="h-5 w-5" />
                <span>Submit to Sharks!</span>
              </motion.button>
            )}
          </div>
        </form>
export default PitchForm;
      </motion.div>
    </div>
  );
};

export default PitchForm;