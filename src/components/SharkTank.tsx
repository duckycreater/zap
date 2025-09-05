import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ThumbsUp, MessageCircle, Trophy, Sparkles, BarChart3, Target, Lightbulb, Users, TrendingUp, CheckCircle, AlertCircle, HelpCircle, XCircle } from 'lucide-react';
import { Pitch, Shark, SharkScore } from '../types';
import { generateDetailedFeedback, generatePitchAnalysis } from '../utils/sharkAnalysis';

interface SharkTankProps {
  pitch: Pitch;
  sharks: Shark[];
  onPitchScored: (pitch: Pitch) => void;
  onPitchRejected?: (pitch: Pitch, reason: string) => void;
}

const SharkTank: React.FC<SharkTankProps> = ({ pitch, sharks, onPitchScored, onPitchRejected }) => {
  const [currentSharkIndex, setCurrentSharkIndex] = useState(0);
  const [scores, setScores] = useState<SharkScore[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [currentScore, setCurrentScore] = useState<SharkScore | null>(null);
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false);
  const [selectedSharkAnalysis, setSelectedSharkAnalysis] = useState<SharkScore | null>(null);
  const [isRejected, setIsRejected] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    if (pitch.scores && pitch.scores.length > 0) {
      setScores(pitch.scores);
      setShowResults(true);
      return;
    }
    
    if (pitch.rejected) {
      setIsRejected(true);
      setRejectionReason(pitch.rejectionReason || 'Pitch did not meet evaluation standards');
      return;
    }
    
    evaluateAll();
  }, []);

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const evaluateAll = async () => {
    setIsEvaluating(true);
    for (let index = 0; index < sharks.length; index++) {
      setCurrentSharkIndex(index);
      await delay(2000);
      const shark = sharks[index];
      
      try {
        // Using pre-trained AI models (e.g., via xAI API or similar) for detailed feedback generation
        const detailedFeedback = await generateDetailedFeedback(pitch, shark);
        
        // Calculate weighted score based on shark's criteria
        const criteriaScores = {
          problemClarity: detailedFeedback.problemClarity.score,
          solutionInnovation: detailedFeedback.solutionInnovation.score,
          marketPotential: detailedFeedback.marketPotential.score,
          feasibility: detailedFeedback.feasibility.score,
          presentation: detailedFeedback.presentation.score,
          uniqueness: detailedFeedback.uniqueness.score,
          targetAudienceFit: detailedFeedback.targetAudienceFit.score,
          scalability: detailedFeedback.scalability.score
        };
        
        let weightedScore = 0;
        Object.entries(shark.evaluationCriteria).forEach(([criterion, weight]) => {
          weightedScore += criteriaScores[criterion as keyof typeof criteriaScores] * weight;
        });
        
        // Add some randomness within shark's range but keep it stricter
        const [min, max] = shark.scoreRange;
        const randomFactor = (Math.random() - 0.5) * 15; // ±7.5 points
        const finalScore = Math.max(min, Math.min(max, Math.round(weightedScore + randomFactor)));
        
        // Select feedback based on score range
        let feedback;
        if (finalScore >= 80) {
          feedback = shark.feedback[Math.floor(Math.random() * shark.feedback.length)];
        } else if (finalScore >= 60) {
          feedback = "Decent concept but needs significant improvement.";
        } else {
          feedback = "This pitch needs major work before it's ready.";
        }
        
        const sharkScore: SharkScore = {
          sharkId: shark.id,
          score: finalScore,
          feedback,
          detailedFeedback
        };

        setCurrentScore(sharkScore);
        setScores(prev => [...prev, sharkScore]);

        await delay(3000);
        setCurrentScore(null);
        
      } catch (error) {
        // Pitch was rejected due to troll detection
        setIsEvaluating(false);
        setIsRejected(true);
        setRejectionReason(error instanceof Error ? error.message : 'Pitch did not meet evaluation standards');
        
        if (onPitchRejected) {
          onPitchRejected(pitch, error instanceof Error ? error.message : 'Pitch did not meet evaluation standards');
        }
        return;
      }
    }
    await finishEvaluation();
  };

  const finishEvaluation = async () => {
    setIsEvaluating(false);
    
    const totalScore = scores.reduce((sum, score) => sum + score.score, 0);
    const averageScore = totalScore / scores.length;
    
    // Generate comprehensive pitch analysis using pre-trained AI models
    const detailedAnalysis = await generatePitchAnalysis(pitch, scores);

    // Compute criteria averages for enhanced breakdown
    const criteriaAverages: { [key: string]: number } = {};
    const criteriaList = [
      'problemClarity', 'solutionInnovation', 'marketPotential', 'feasibility',
      'presentation', 'uniqueness', 'targetAudienceFit', 'scalability'
    ];
    criteriaList.forEach(crit => {
      const sum = scores.reduce((acc, s) => acc + s.detailedFeedback[crit].score, 0);
      criteriaAverages[crit] = sum / scores.length;
    });
    
    const updatedPitch: Pitch = {
      ...pitch,
      scores,
      totalScore,
      averageScore,
      detailedAnalysis,
      criteriaAverages
    };

    setTimeout(() => {
      setShowResults(true);
      onPitchScored(updatedPitch);
    }, 1000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success-600';
    if (score >= 60) return 'text-warning-600';
    return 'text-error-600';
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 80) return 'bg-success-500';
    if (score >= 60) return 'bg-warning-500';
    return 'bg-error-500';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'D';
  };

  const getCriteriaIcon = (criterion: string) => {
    switch (criterion) {
      case 'problemClarity': return <Target className="h-4 w-4" />;
      case 'solutionInnovation': return <Lightbulb className="h-4 w-4" />;
      case 'marketPotential': return <TrendingUp className="h-4 w-4" />;
      case 'feasibility': return <CheckCircle className="h-4 w-4" />;
      case 'presentation': return <MessageCircle className="h-4 w-4" />;
      case 'uniqueness': return <Star className="h-4 w-4" />;
      case 'targetAudienceFit': return <Users className="h-4 w-4" />;
      case 'scalability': return <BarChart3 className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getCriteriaLabel = (criterion: string) => {
    switch (criterion) {
      case 'problemClarity': return 'Problem Clarity';
      case 'solutionInnovation': return 'Solution Innovation';
      case 'marketPotential': return 'Market Potential';
      case 'feasibility': return 'Feasibility';
      case 'presentation': return 'Presentation';
      case 'uniqueness': return 'Uniqueness';
      case 'targetAudienceFit': return 'Target Audience Fit';
      case 'scalability': return 'Scalability';
      default: return criterion;
    }
  };

  if (isRejected) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="bg-error-100 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center mb-6"
          >
            <XCircle className="h-10 w-10 text-error-600" />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Pitch Declined</h1>
          <div className="bg-error-50 rounded-xl p-6 mb-6">
            <p className="text-error-800 font-medium mb-2">Reason for declining:</p>
            <p className="text-error-700">{rejectionReason}</p>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-gray-800 mb-3">Requirements for a Professional Pitch:</h3>
            <ul className="text-left space-y-2 text-gray-700">
              <li>• Provide detailed, thoughtful responses to all sections</li>
              <li>• Use professional language and business terminology</li>
              <li>• Ensure your problem and solution are clearly related</li>
              <li>• Include specific examples and details</li>
              <li>• Make sure your pitch makes business sense</li>
              <li>• Avoid gibberish, nonsense words, or inappropriate content</li>
              <li>• Write with seriousness and professionalism</li>
              <li>• Consider using AI tools for refinement (e.g., pre-trained models for idea validation)</li>
            </ul>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="mt-6 bg-primary-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
          >
            Create a New Pitch
          </motion.button>
        </div>
      </motion.div>
    );
  }

  if (showResults) {
    const totalScore = scores.reduce((sum, score) => sum + score.score, 0);
    const averageScore = totalScore / scores.length;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-6xl mx-auto space-y-8"
      >
        {/* Results Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="bg-gradient-to-r from-primary-500 to-purple-500 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center"
          >
            <Trophy className="h-10 w-10 text-white" />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-gray-800">Comprehensive Evaluation Complete!</h1>
          <p className="text-gray-600">Here's your detailed analysis from our expert sharks, powered by advanced pre-trained AI models:</p>
        </div>

        {/* Pitch Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">{pitch.title}</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">Category:</span>
              <span className="ml-2 bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs">
                {pitch.category}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Target Audience:</span>
              <span className="ml-2 text-gray-800">{pitch.targetAudience}</span>
            </div>
          </div>
        </motion.div>

        {/* Average Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-success-50 to-success-100 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Overall Score</h2>
          <div className="flex items-center justify-center space-x-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className={`text-6xl font-bold ${getScoreColor(averageScore)}`}
            >
              {averageScore.toFixed(1)}
            </motion.div>
            <div className="text-left">
              <p className="text-2xl font-bold text-gray-800">{getScoreGrade(averageScore)}</p>
              <p className="text-sm text-gray-600">out of 100</p>
            </div>
          </div>
          {averageScore < 60 && (
            <div className="mt-4 bg-warning-100 rounded-lg p-4">
              <p className="text-warning-800 font-medium">
                💡 This score indicates significant room for improvement. Review the detailed feedback to strengthen your pitch!
              </p>
            </div>
          )}
        </motion.div>

        {/* Criteria Breakdown */}
        {pitch.criteriaAverages && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Target className="h-6 w-6 mr-2 text-primary-500" />
              Criteria Breakdown (Averages)
            </h3>
            <div className="space-y-4">
              {Object.entries(pitch.criteriaAverages).map(([crit, avg]) => (
                <div key={crit}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-gray-800">{getCriteriaLabel(crit)}</span>
                    <span className={`font-bold ${getScoreColor(avg)}`}>{avg.toFixed(1)}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${avg}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`rounded-full h-2 ${getScoreBarColor(avg)}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Individual Shark Scores */}
        <div className="grid md:grid-cols-2 gap-6">
          {scores.map((score, index) => {
            const shark = sharks.find(s => s.id === score.sharkId)!;
            return (
              <motion.div
                key={score.sharkId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-gradient-to-r from-primary-500 to-purple-500 p-3 rounded-full text-2xl">
                    {shark.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{shark.name}</h3>
                    <p className="text-sm text-gray-600">{shark.personality}</p>
                    <p className="text-xs text-gray-500">Expert in: {shark.expertise.join(', ')}</p>
                    <p className="text-xs text-gray-500">Strictness Level: {shark.strictnessLevel}/10</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(score.score)}`}>
                      {score.score}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <p className="text-sm text-gray-700">"{score.feedback}"</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedSharkAnalysis(score);
                    setShowDetailedAnalysis(true);
                  }}
                  className="w-full bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium"
                >
                  View Detailed Analysis
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Comprehensive Analysis Summary */}
        {pitch.detailedAnalysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <BarChart3 className="h-6 w-6 mr-2 text-primary-500" />
              Comprehensive Analysis
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-success-600 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Strengths
                </h4>
                <ul className="space-y-2">
                  {pitch.detailedAnalysis.strengths.map((strength, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start">
                      <span className="text-success-500 mr-2">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-error-600 mb-3 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Areas for Improvement
                </h4>
                <ul className="space-y-2">
                  {pitch.detailedAnalysis.weaknesses.map((weakness, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start">
                      <span className="text-error-500 mr-2">•</span>
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-purple-50 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Overall Recommendation</h4>
              <p className="text-gray-700">{pitch.detailedAnalysis.overallRecommendation}</p>
            </div>

            <div className="mt-6 p-4 bg-warning-50 rounded-lg">
              <h4 className="font-bold text-warning-800 mb-2">Risk Assessment</h4>
              <p className="text-warning-700">{pitch.detailedAnalysis.riskAssessment}</p>
            </div>
          </motion.div>
        )}

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Sparkles className="h-6 w-6 mr-2 text-accent-500" />
            Achievements Unlocked!
          </h3>
          <div className="flex flex-wrap gap-3">
            {averageScore >= 80 && (
              <div className="bg-success-100 text-success-700 px-3 py-2 rounded-full text-sm font-medium">
                🏆 Excellent Pitch
              </div>
            )}
            {averageScore >= 70 && (
              <div className="bg-primary-100 text-primary-700 px-3 py-2 rounded-full text-sm font-medium">
                ⭐ Solid Presentation
              </div>
            )}
            {pitch.category === 'Environment' && (
              <div className="bg-secondary-100 text-secondary-700 px-3 py-2 rounded-full text-sm font-medium">
                🌱 Eco Warrior
              </div>
            )}
            <div className="bg-purple-100 text-purple-700 px-3 py-2 rounded-full text-sm font-medium">
              🎯 Pitch Complete
            </div>
            {averageScore >= 95 && (
              <div className="bg-yellow-100 text-yellow-700 px-3 py-2 rounded-full text-sm font-medium">
                🌟 Near Perfect Score
              </div>
            )}
            {averageScore >= 80 && (
              <div className="bg-indigo-100 text-indigo-700 px-3 py-2 rounded-full text-sm font-medium">
                🤖 AI-Enhanced Excellence
              </div>
            )}
          </div>
        </motion.div>

        {/* Detailed Analysis Modal */}
        <AnimatePresence>
          {showDetailedAnalysis && selectedSharkAnalysis && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setShowDetailedAnalysis(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-8 max-w-4xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">
                    Detailed Analysis from {sharks.find(s => s.id === selectedSharkAnalysis.sharkId)?.name}
                  </h3>
                  <button
                    onClick={() => setShowDetailedAnalysis(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Criteria Breakdown */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {Object.entries(selectedSharkAnalysis.detailedFeedback).map(([criterion, data]) => {
                    if (typeof data === 'object' && 'score' in data && 'comment' in data) {
                      return (
                        <div key={criterion} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              {getCriteriaIcon(criterion)}
                              <span className="font-semibold text-gray-800">
                                {getCriteriaLabel(criterion)}
                              </span>
                            </div>
                            <span className={`font-bold text-lg ${getScoreColor(data.score)}`}>
                              {data.score}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{data.comment}</p>
                          <div className="bg-gray-200 rounded-full h-2 mt-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${data.score}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                              className={`rounded-full h-2 ${getScoreBarColor(data.score)}`}
                            />
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>

                {/* Overall Impression */}
                <div className="bg-primary-50 rounded-lg p-6 mb-6">
                  <h4 className="font-bold text-primary-800 mb-3">Overall Impression</h4>
                  <p className="text-primary-700">{selectedSharkAnalysis.detailedFeedback.overallImpression}</p>
                </div>

                {/* Specific Suggestions */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <Lightbulb className="h-5 w-5 mr-2 text-accent-500" />
                    Specific Suggestions
                  </h4>
                  <ul className="space-y-2">
                    {selectedSharkAnalysis.detailedFeedback.specificSuggestions.map((suggestion, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-accent-500 mr-2">•</span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Questions for Pitcher */}
                <div>
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <HelpCircle className="h-5 w-5 mr-2 text-purple-500" />
                    Questions to Consider
                  </h4>
                  <ul className="space-y-2">
                    {selectedSharkAnalysis.detailedFeedback.questionsForPitcher.map((question, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-purple-500 mr-2">?</span>
                        {question}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Pitch Presentation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-lg"
      >
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{pitch.title}</h1>
          <div className="flex justify-center items-center space-x-4">
            <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-medium">
              {pitch.category}
            </span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-600">Target: {pitch.targetAudience}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                <MessageCircle className="h-5 w-5 mr-2 text-primary-500" />
                The Problem
              </h3>
              <p className="text-gray-600">{pitch.problemSolved}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                <ThumbsUp className="h-5 w-5 mr-2 text-success-500" />
                Our Solution
              </h3>
              <p className="text-gray-600">{pitch.solution}</p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-2 flex items-center">
                <Star className="h-5 w-5 mr-2 text-accent-500" />
                What Makes It Special
              </h3>
              <p className="text-gray-600">{pitch.uniqueFeature}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600">{pitch.description}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Shark Evaluation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl p-8"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
          The Sharks Are Conducting Rigorous Analysis...
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {sharks.map((shark, index) => {
            const hasScored = scores.some(s => s.sharkId === shark.id);
            const isCurrentlyEvaluating = currentSharkIndex === index && isEvaluating;
            const sharkScore = scores.find(s => s.sharkId === shark.id);

            return (
              <motion.div
                key={shark.id}
                className={`bg-white rounded-xl p-6 shadow-lg text-center transition-all duration-500 relative overflow-hidden ${
                  isCurrentlyEvaluating ? 'ring-4 ring-primary-300 scale-105' : ''
                }`}
                animate={isCurrentlyEvaluating ? { y: [-5, 5, -5] } : {}}
                transition={{ duration: 1, repeat: isCurrentlyEvaluating ? Infinity : 0 }}
              >
                <div className="bg-gradient-to-r from-primary-500 to-purple-500 p-4 rounded-full text-3xl mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                  {shark.avatar}
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{shark.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{shark.personality}</p>
                <p className="text-xs text-gray-500 mb-2">Expert: {shark.expertise[0]}</p>
                <p className="text-xs text-gray-500 mb-4">Strictness: {shark.strictnessLevel}/10</p>
                
                <AnimatePresence>
                  {hasScored ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-2"
                    >
                      <div className={`text-2xl font-bold ${getScoreColor(sharkScore!.score)}`}>
                        {sharkScore!.score}
                      </div>
                      <div className="bg-gray-100 rounded-lg p-2">
                        <p className="text-xs text-gray-700">"{sharkScore!.feedback}"</p>
                      </div>
                    </motion.div>
                  ) : isCurrentlyEvaluating ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                      </div>
                      <p className="text-xs text-gray-600">Analyzing with AI...</p>
                    </motion.div>
                  ) : (
                    <div className="text-gray-400">
                      <div className="w-8 h-8 bg-gray-200 rounded-full mx-auto"></div>
                      <p className="text-xs mt-2">Waiting</p>
                    </div>
                  )}
                </AnimatePresence>

                {currentScore && currentScore.sharkId === shark.id && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0 bg-primary-500 rounded-xl flex items-center justify-center text-white"
                  >
                    <div className="text-center">
                      <div className="text-4xl font-bold">{currentScore.score}</div>
                      <p className="text-sm mt-2">"{currentScore.feedback}"</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {isEvaluating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <p className="text-lg text-gray-600 mb-2">
              {currentSharkIndex < sharks.length 
                ? `${sharks[currentSharkIndex].name} is conducting detailed AI-powered analysis...`
                : 'Compiling comprehensive results with pre-trained models...'
              }
            </p>
            <p className="text-sm text-gray-500">
              Evaluating problem clarity, innovation, market potential, feasibility, and more using advanced AI...
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SharkTank;