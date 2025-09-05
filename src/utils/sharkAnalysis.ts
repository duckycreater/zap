import { Pitch, Shark, SharkScore, DetailedFeedback, PitchAnalysis } from '../types';

// Enhanced troll detection keywords and patterns for rejection
const REJECTION_INDICATORS = {
  gibberish: ['asdfgh', 'qwerty', 'blahblah', 'hahaha', 'lololol', 'random', 'whatever', 'idk', 'dunno', 'lmao', 'wtf', 'omg'],
  inappropriate: ['stupid', 'dumb', 'hate', 'sucks', 'terrible', 'worst', 'garbage', 'trash', 'shit', 'fuck', 'damn'],
  minimal: ['test', 'hi', 'hello', 'ok', 'yes', 'no', 'maybe', 'sure', 'fine', 'good', 'bad'],
  repetitive: /(.)\1{4,}/, // 5+ repeated characters
  allGibberish: /^[^aeiou\s]{10,}$/i, // Long strings without vowels
  allCaps: /^[A-Z\s]{30,}$/, // Long all-caps text
  onlyNumbers: /^\d+$/, // Only numbers
  onlySymbols: /^[^\w\s]{5,}$/, // Only symbols
  keyboardMashing: /qwerty|asdf|zxcv|1234|abcd/i,
  nonsenseWords: ['blabla', 'lalala', 'hehehe', 'hohoho', 'nanana', 'dadada']
};

const QUALITY_INDICATORS = {
  business: ['revenue', 'profit', 'customer', 'market', 'strategy', 'growth', 'scale', 'investment', 'business model', 'startup', 'company', 'sales', 'marketing'],
  innovation: ['technology', 'innovation', 'solution', 'unique', 'patent', 'algorithm', 'platform', 'system', 'app', 'software', 'digital'],
  problem: ['problem', 'challenge', 'issue', 'pain point', 'difficulty', 'struggle', 'need', 'gap', 'solve', 'address'],
  impact: ['impact', 'benefit', 'improve', 'help', 'solve', 'address', 'change', 'transform', 'better', 'enhance']
};

// Enhanced analysis keywords and patterns
const ANALYSIS_KEYWORDS = {
  innovation: ['AI', 'machine learning', 'blockchain', 'VR', 'AR', 'IoT', 'automation', 'smart', 'digital', 'tech', 'app', 'platform', 'algorithm'],
  sustainability: ['eco', 'green', 'sustainable', 'environment', 'climate', 'renewable', 'carbon', 'waste', 'recycling', 'clean'],
  social: ['community', 'social', 'education', 'health', 'accessibility', 'inclusion', 'diversity', 'mental health', 'wellbeing'],
  scalability: ['global', 'worldwide', 'scale', 'expand', 'growth', 'market', 'users', 'customers', 'network'],
  feasibility: ['simple', 'easy', 'affordable', 'cost-effective', 'practical', 'realistic', 'achievable']
};

const PROBLEM_INDICATORS = {
  clear: ['problem', 'issue', 'challenge', 'difficulty', 'struggle', 'pain point', 'frustration'],
  urgent: ['urgent', 'critical', 'important', 'necessary', 'essential', 'vital', 'crucial'],
  widespread: ['many', 'most', 'everyone', 'all', 'widespread', 'common', 'universal']
};

const SOLUTION_INDICATORS = {
  innovative: ['new', 'novel', 'unique', 'first', 'revolutionary', 'breakthrough', 'cutting-edge'],
  practical: ['simple', 'easy', 'straightforward', 'user-friendly', 'intuitive', 'accessible'],
  comprehensive: ['complete', 'full', 'comprehensive', 'all-in-one', 'integrated', 'holistic']
};

export function detectTrollPitch(pitch: Pitch): { isTroll: boolean; reason: string; shouldReject: boolean } {
  const allText = `${pitch.title} ${pitch.description} ${pitch.problemSolved} ${pitch.solution} ${pitch.uniqueFeature}`.toLowerCase();
  
  // REJECTION CRITERIA - These will cause immediate rejection
  
  // Check for absolute minimum length requirements
  if (pitch.title.length < 3) {
    return { isTroll: true, reason: 'Title is too short to be a serious business pitch', shouldReject: true };
  }
  
  if (pitch.description.length < 10) {
    return { isTroll: true, reason: 'Description lacks any meaningful content for evaluation', shouldReject: true };
  }
  
  if (pitch.problemSolved.length < 10) {
    return { isTroll: true, reason: 'Problem statement is completely inadequate', shouldReject: true };
  }
  
  if (pitch.solution.length < 10) {
    return { isTroll: true, reason: 'Solution description is completely inadequate', shouldReject: true };
  }
  
  // Check for gibberish and nonsense words - REJECTION
  const gibberishCount = REJECTION_INDICATORS.gibberish.filter(word => allText.includes(word)).length;
  if (gibberishCount >= 3) {
    return { isTroll: true, reason: 'Pitch contains excessive gibberish and nonsensical content', shouldReject: true };
  }
  
  // Check for nonsense words - REJECTION
  const nonsenseCount = REJECTION_INDICATORS.nonsenseWords.filter(word => allText.includes(word)).length;
  if (nonsenseCount >= 2) {
    return { isTroll: true, reason: 'Pitch contains nonsense words and appears to be a joke submission', shouldReject: true };
  }
  
  // Check for inappropriate content - REJECTION
  const inappropriateCount = REJECTION_INDICATORS.inappropriate.filter(word => allText.includes(word)).length;
  if (inappropriateCount >= 2) {
    return { isTroll: true, reason: 'Pitch contains inappropriate language unsuitable for professional evaluation', shouldReject: true };
  }
  
  // Check for keyboard mashing - REJECTION
  if (REJECTION_INDICATORS.keyboardMashing.test(allText)) {
    return { isTroll: true, reason: 'Pitch appears to contain keyboard mashing rather than meaningful content', shouldReject: true };
  }
  
  // Check for repetitive characters - REJECTION
  if (REJECTION_INDICATORS.repetitive.test(allText)) {
    return { isTroll: true, reason: 'Pitch contains excessive repetitive characters indicating it\'s not serious', shouldReject: true };
  }
  
  // Check for all gibberish (long strings without vowels) - REJECTION
  const words = allText.split(' ');
  const gibberishWords = words.filter(word => word.length > 8 && REJECTION_INDICATORS.allGibberish.test(word));
  if (gibberishWords.length >= 3) {
    return { isTroll: true, reason: 'Pitch contains gibberish text that cannot be meaningfully evaluated', shouldReject: true };
  }
  
  // Check for excessive caps - REJECTION
  if (REJECTION_INDICATORS.allCaps.test(pitch.title) || REJECTION_INDICATORS.allCaps.test(pitch.description)) {
    return { isTroll: true, reason: 'Pitch uses excessive capitalization suggesting unprofessional intent', shouldReject: true };
  }
  
  // Check for only numbers or symbols in title - REJECTION
  if (REJECTION_INDICATORS.onlyNumbers.test(pitch.title) || REJECTION_INDICATORS.onlySymbols.test(pitch.title)) {
    return { isTroll: true, reason: 'Pitch title contains only numbers or symbols, indicating it\'s not serious', shouldReject: true };
  }
  
  // Check for minimal effort with very short content - REJECTION
  const minimalCount = REJECTION_INDICATORS.minimal.filter(word => allText.includes(word)).length;
  if (minimalCount >= 4 && allText.length < 80) {
    return { isTroll: true, reason: 'Pitch appears to be a minimal effort submission without serious business content', shouldReject: true };
  }
  
  // Check for complete lack of business content - REJECTION
  const businessWords = QUALITY_INDICATORS.business.filter(word => allText.includes(word)).length;
  const innovationWords = QUALITY_INDICATORS.innovation.filter(word => allText.includes(word)).length;
  const problemWords = QUALITY_INDICATORS.problem.filter(word => allText.includes(word)).length;
  const impactWords = QUALITY_INDICATORS.impact.filter(word => allText.includes(word)).length;
  
  const qualityScore = businessWords + innovationWords + problemWords + impactWords;
  
  // If pitch is reasonably long but has absolutely no business-related content - REJECTION
  if (allText.length > 150 && qualityScore === 0) {
    return { isTroll: true, reason: 'Pitch lacks any recognizable business concepts, terminology, or serious content', shouldReject: true };
  }
  
  // Check for complete incoherence between problem and solution - REJECTION
  const problemText = pitch.problemSolved.toLowerCase();
  const solutionText = pitch.solution.toLowerCase();
  
  if (problemText.length > 20 && solutionText.length > 20) {
    const problemWordsList = problemText.split(' ').filter(word => word.length > 3);
    const solutionWordsList = solutionText.split(' ').filter(word => word.length > 3);
    const commonWords = problemWordsList.filter(word => solutionWordsList.includes(word));
    
    // Check if there's any logical connection
    const hasLogicalConnection = commonWords.length > 0 || 
      QUALITY_INDICATORS.business.some(word => problemText.includes(word) && solutionText.includes(word)) ||
      QUALITY_INDICATORS.innovation.some(word => problemText.includes(word) || solutionText.includes(word));
    
    if (!hasLogicalConnection && problemWordsList.length > 5 && solutionWordsList.length > 5) {
      return { isTroll: true, reason: 'Problem and solution are completely unrelated and incoherent', shouldReject: true };
    }
  }
  
  // LOW QUALITY BUT NOT REJECTION CRITERIA
  // These will result in low scores but not rejection
  
  // Check for very short but not completely inadequate content
  if (pitch.description.length < 30 || pitch.problemSolved.length < 30 || pitch.solution.length < 30) {
    return { isTroll: true, reason: 'Pitch lacks sufficient detail and depth for proper evaluation', shouldReject: false };
  }
  
  // Check for some gibberish but not excessive
  if (gibberishCount >= 1) {
    return { isTroll: true, reason: 'Pitch contains some unprofessional language and lacks seriousness', shouldReject: false };
  }
  
  // Check for minimal business content but some present
  if (allText.length > 100 && qualityScore < 2) {
    return { isTroll: true, reason: 'Pitch lacks sufficient business focus and professional terminology', shouldReject: false };
  }
  
  // Check for poor structure and presentation
  const hasBasicStructure = pitch.description.includes('.') && pitch.problemSolved.includes('.') && pitch.solution.includes('.');
  if (!hasBasicStructure && allText.length > 50) {
    return { isTroll: true, reason: 'Pitch lacks proper structure and professional presentation', shouldReject: false };
  }
  
  return { isTroll: false, reason: '', shouldReject: false };
}

export function analyzeKeywords(text: string, keywords: string[]): number {
  const lowerText = text.toLowerCase();
  const matches = keywords.filter(keyword => lowerText.includes(keyword.toLowerCase()));
  return Math.min(matches.length * 10, 100);
}

export function analyzeProblemClarity(pitch: Pitch): { score: number; comment: string } {
  const problemText = `${pitch.problemSolved} ${pitch.description}`.toLowerCase();
  
  let score = 30; // Lower base score for stricter evaluation
  let comments = [];
  
  // Check for clear problem statement
  const problemWords = PROBLEM_INDICATORS.clear.filter(word => problemText.includes(word));
  if (problemWords.length > 0) {
    score += 20;
    comments.push("identifies a clear problem");
  } else {
    score -= 10;
    comments.push("problem identification could be clearer");
  }
  
  // Check for urgency indicators
  const urgencyWords = PROBLEM_INDICATORS.urgent.filter(word => problemText.includes(word));
  if (urgencyWords.length > 0) {
    score += 15;
    comments.push("addresses an urgent need");
  }
  
  // Check for scope indicators
  const scopeWords = PROBLEM_INDICATORS.widespread.filter(word => problemText.includes(word));
  if (scopeWords.length > 0) {
    score += 15;
    comments.push("tackles a widespread issue");
  }
  
  // Stricter length and detail requirements
  if (pitch.problemSolved.length > 150) {
    score += 15;
    comments.push("provides comprehensive problem analysis");
  } else if (pitch.problemSolved.length > 80) {
    score += 8;
    comments.push("provides adequate problem description");
  } else {
    score -= 20;
    comments.push("needs much more detailed problem explanation");
  }
  
  // Check for specific examples or data
  const hasNumbers = /\d+/.test(problemText);
  const hasPercentage = /%/.test(problemText);
  const hasStatistics = /million|billion|thousand|percent|study|research|survey/.test(problemText);
  
  if (hasNumbers || hasPercentage || hasStatistics) {
    score += 10;
    comments.push("includes supporting data or statistics");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The pitch ${comments.join(', ')}.`
    : "The problem statement needs significant improvement in clarity and detail.";
  
  return { score, comment };
}

export function analyzeSolutionInnovation(pitch: Pitch): { score: number; comment: string } {
  const solutionText = `${pitch.solution} ${pitch.uniqueFeature}`.toLowerCase();
  
  let score = 25; // Lower base score for stricter evaluation
  let comments = [];
  
  // Check for innovation keywords
  const innovationScore = analyzeKeywords(solutionText, ANALYSIS_KEYWORDS.innovation);
  if (innovationScore > 30) {
    score += 25;
    comments.push("incorporates cutting-edge technology");
  } else if (innovationScore > 15) {
    score += 15;
    comments.push("shows some technological innovation");
  }
  
  // Check for uniqueness indicators
  const uniqueWords = SOLUTION_INDICATORS.innovative.filter(word => solutionText.includes(word));
  if (uniqueWords.length > 2) {
    score += 20;
    comments.push("presents highly novel approach");
  } else if (uniqueWords.length > 0) {
    score += 10;
    comments.push("shows some innovation");
  }
  
  // Stricter solution complexity and depth requirements
  if (pitch.solution.length > 200) {
    score += 20;
    comments.push("offers detailed and comprehensive solution");
  } else if (pitch.solution.length > 100) {
    score += 10;
    comments.push("provides adequate solution detail");
  } else {
    score -= 15;
    comments.push("solution needs much more detail and depth");
  }
  
  // Check unique feature description
  if (pitch.uniqueFeature.length > 100) {
    score += 15;
    comments.push("clearly articulates distinctive features");
  } else if (pitch.uniqueFeature.length > 50) {
    score += 8;
    comments.push("highlights some unique aspects");
  } else {
    score -= 10;
    comments.push("unique features need better explanation");
  }
  
  // Check for technical feasibility indicators
  const technicalWords = ['prototype', 'tested', 'proven', 'validated', 'research', 'development'];
  const hasTechnicalEvidence = technicalWords.some(word => solutionText.includes(word));
  if (hasTechnicalEvidence) {
    score += 10;
    comments.push("shows evidence of technical validation");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The solution ${comments.join(', ')}.`
    : "The solution needs significant improvement in innovation, detail, and technical depth.";
  
  return { score, comment };
}

export function analyzeMarketPotential(pitch: Pitch): { score: number; comment: string } {
  const fullText = `${pitch.targetAudience} ${pitch.description} ${pitch.category}`.toLowerCase();
  
  let score = 30; // Lower base score for stricter evaluation
  let comments = [];
  
  // Stricter target audience analysis
  const audienceWords = pitch.targetAudience.toLowerCase().split(' ');
  if (audienceWords.length > 4) {
    score += 20;
    comments.push("targets well-defined audience segment");
  } else if (audienceWords.length > 2) {
    score += 10;
    comments.push("has identified target audience");
  } else {
    score -= 15;
    comments.push("target audience definition is too vague");
  }
  
  // Check for market size indicators
  const marketSizeWords = ['million', 'billion', 'market size', 'industry', 'tam', 'sam', 'som'];
  const hasMarketSize = marketSizeWords.some(word => fullText.includes(word));
  if (hasMarketSize) {
    score += 20;
    comments.push("demonstrates market size awareness");
  }
  
  // Check for scalability indicators
  const scalabilityScore = analyzeKeywords(fullText, ANALYSIS_KEYWORDS.scalability);
  if (scalabilityScore > 20) {
    score += 25;
    comments.push("shows strong scalability potential");
  } else if (scalabilityScore > 10) {
    score += 12;
    comments.push("has some scalability elements");
  }
  
  // Stricter category-based market assessment
  const highPotentialCategories = ['technology', 'health', 'education', 'environment'];
  const mediumPotentialCategories = ['entertainment', 'food & lifestyle', 'social impact'];
  
  if (highPotentialCategories.includes(pitch.category.toLowerCase())) {
    score += 15;
    comments.push("operates in high-growth market sector");
  } else if (mediumPotentialCategories.includes(pitch.category.toLowerCase())) {
    score += 8;
    comments.push("operates in established market sector");
  }
  
  // Check for competitive analysis
  const competitiveWords = ['competitor', 'competition', 'competitive', 'advantage', 'differentiation'];
  const hasCompetitiveAnalysis = competitiveWords.some(word => fullText.includes(word));
  if (hasCompetitiveAnalysis) {
    score += 15;
    comments.push("shows competitive market awareness");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The market potential ${comments.join(', ')}.`
    : "Market potential analysis needs significant improvement with better audience definition and market research.";
  
  return { score, comment };
}

export function analyzeFeasibility(pitch: Pitch): { score: number; comment: string } {
  const solutionText = `${pitch.solution} ${pitch.description}`.toLowerCase();
  
  let score = 35; // Lower base score for stricter evaluation
  let comments = [];
  
  // Check for practical indicators
  const practicalScore = analyzeKeywords(solutionText, ANALYSIS_KEYWORDS.feasibility);
  if (practicalScore > 20) {
    score += 20;
    comments.push("presents practical implementation approach");
  } else if (practicalScore > 10) {
    score += 10;
    comments.push("shows some practical considerations");
  }
  
  // Stricter complexity assessment
  const complexWords = ['complex', 'complicated', 'difficult', 'challenging', 'advanced', 'sophisticated'];
  const complexityMentions = complexWords.filter(word => solutionText.includes(word));
  if (complexityMentions.length > 3) {
    score -= 25;
    comments.push("may face significant implementation challenges");
  } else if (complexityMentions.length > 1) {
    score -= 10;
    comments.push("has some implementation complexity");
  }
  
  // Check for resource considerations
  const resourceWords = ['budget', 'cost', 'funding', 'investment', 'resources', 'team', 'skills', 'expertise'];
  const resourceMentions = resourceWords.filter(word => solutionText.includes(word));
  if (resourceMentions.length > 2) {
    score += 15;
    comments.push("demonstrates resource planning awareness");
  } else if (resourceMentions.length > 0) {
    score += 8;
    comments.push("shows some resource consideration");
  } else {
    score -= 10;
    comments.push("lacks resource planning details");
  }
  
  // Check for implementation timeline
  const timeWords = ['timeline', 'schedule', 'phase', 'stage', 'milestone', 'launch', 'development'];
  const hasTimeline = timeWords.some(word => solutionText.includes(word));
  if (hasTimeline) {
    score += 15;
    comments.push("includes implementation timeline considerations");
  }
  
  // Check for risk assessment
  const riskWords = ['risk', 'challenge', 'obstacle', 'barrier', 'limitation'];
  const hasRiskAssessment = riskWords.some(word => solutionText.includes(word));
  if (hasRiskAssessment) {
    score += 10;
    comments.push("acknowledges potential risks and challenges");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The solution ${comments.join(', ')}.`
    : "Feasibility assessment needs significant improvement with better resource planning and risk analysis.";
  
  return { score, comment };
}

export function analyzePresentation(pitch: Pitch): { score: number; comment: string } {
  let score = 40; // Lower base score for stricter evaluation
  let comments = [];
  
  // Stricter completeness check
  const fields = [pitch.title, pitch.description, pitch.problemSolved, pitch.solution, pitch.uniqueFeature];
  const wellCompletedFields = fields.filter(field => field && field.length > 50);
  
  if (wellCompletedFields.length === fields.length) {
    score += 25;
    comments.push("provides comprehensive and detailed information");
  } else if (wellCompletedFields.length >= 4) {
    score += 15;
    comments.push("covers most areas with good detail");
  } else if (wellCompletedFields.length >= 3) {
    score += 8;
    comments.push("covers key areas but needs more detail");
  } else {
    score -= 20;
    comments.push("lacks sufficient detail across multiple areas");
  }
  
  // Stricter length requirements
  const avgLength = fields.reduce((sum, field) => sum + (field?.length || 0), 0) / fields.length;
  if (avgLength > 120) {
    score += 20;
    comments.push("offers thorough and detailed explanations");
  } else if (avgLength > 80) {
    score += 10;
    comments.push("provides adequate detail level");
  } else if (avgLength < 40) {
    score -= 20;
    comments.push("needs significantly more detailed descriptions");
  }
  
  // Check title effectiveness
  if (pitch.title.length > 10 && pitch.title.length < 80) {
    score += 10;
    comments.push("has clear, appropriately-sized title");
  } else if (pitch.title.length < 10) {
    score -= 10;
    comments.push("title is too brief");
  }
  
  // Check for professional language
  const professionalWords = ['strategy', 'analysis', 'implementation', 'development', 'optimization', 'methodology'];
  const hasProfessionalLanguage = professionalWords.some(word => 
    fields.some(field => field?.toLowerCase().includes(word))
  );
  if (hasProfessionalLanguage) {
    score += 10;
    comments.push("uses professional business terminology");
  }
  
  // Check for structure and flow
  const hasStructure = pitch.description.includes('.') && pitch.problemSolved.includes('.') && pitch.solution.includes('.');
  if (hasStructure) {
    score += 8;
    comments.push("demonstrates good structural organization");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The presentation ${comments.join(', ')}.`
    : "The presentation needs significant improvement in detail, structure, and professional communication.";
  
  return { score, comment };
}

// Fixed scoring functions for uniqueness, scalability, and target audience fit
export function analyzeUniqueness(pitch: Pitch, isBadPitch: boolean): { score: number; comment: string } {
  if (isBadPitch) {
    return {
      score: Math.floor(Math.random() * 20 + 5), // 5-25 for bad pitches
      comment: "The unique value proposition is unclear and lacks compelling differentiation from existing solutions."
    };
  }

  const uniqueFeatureLength = pitch.uniqueFeature.length;
  const hasInnovativeWords = SOLUTION_INDICATORS.innovative.some(word => 
    pitch.uniqueFeature.toLowerCase().includes(word)
  );
  
  let score = 30;
  let comments = [];
  
  if (uniqueFeatureLength > 150 && hasInnovativeWords) {
    score += 40;
    comments.push("exceptionally well-articulated unique features");
  } else if (uniqueFeatureLength > 100 && hasInnovativeWords) {
    score += 25;
    comments.push("good explanation of unique aspects with innovative elements");
  } else if (uniqueFeatureLength > 50) {
    score += 15;
    comments.push("adequate explanation of unique aspects");
  } else {
    score -= 15;
    comments.push("unique value proposition needs strengthening");
  }
  
  // Check for competitive differentiation
  const competitiveWords = ['different', 'unlike', 'first', 'only', 'exclusive', 'proprietary'];
  const hasCompetitiveDiff = competitiveWords.some(word => 
    pitch.uniqueFeature.toLowerCase().includes(word)
  );
  
  if (hasCompetitiveDiff) {
    score += 15;
    comments.push("demonstrates clear competitive differentiation");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The uniqueness ${comments.join(', ')}.`
    : "The unique value proposition needs significant strengthening and clearer articulation of competitive advantages.";
  
  return { score, comment };
}

export function analyzeTargetAudienceFit(pitch: Pitch, isBadPitch: boolean): { score: number; comment: string } {
  if (isBadPitch) {
    return {
      score: Math.floor(Math.random() * 25 + 10), // 10-35 for bad pitches
      comment: "The target audience is poorly defined and doesn't demonstrate clear understanding of customer needs."
    };
  }

  const audienceWords = pitch.targetAudience.toLowerCase().split(' ');
  const hasSpecifics = /age|income|location|demographic|segment|teens|adults|students|professionals/.test(pitch.targetAudience.toLowerCase());
  
  let score = 35;
  let comments = [];
  
  if (audienceWords.length > 5 && hasSpecifics) {
    score += 35;
    comments.push("excellent target audience definition with specific demographics");
  } else if (audienceWords.length > 3 && hasSpecifics) {
    score += 25;
    comments.push("good target audience identification with some specifics");
  } else if (audienceWords.length > 2) {
    score += 10;
    comments.push("basic target audience identification");
  } else {
    score -= 20;
    comments.push("target audience definition is too vague");
  }
  
  // Check for audience size indicators
  const sizeWords = ['million', 'thousand', 'large', 'growing', 'expanding'];
  const hasSizeIndicators = sizeWords.some(word => 
    pitch.targetAudience.toLowerCase().includes(word)
  );
  
  if (hasSizeIndicators) {
    score += 15;
    comments.push("includes market size considerations");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The target audience fit ${comments.join(', ')}.`
    : "Target audience definition requires comprehensive improvement with specific demographic analysis.";
  
  return { score, comment };
}

export function analyzeScalability(pitch: Pitch, isBadPitch: boolean): { score: number; comment: string } {
  if (isBadPitch) {
    return {
      score: Math.floor(Math.random() * 20 + 5), // 5-25 for bad pitches
      comment: "The scalability path is completely unclear and lacks any growth strategy or business model considerations."
    };
  }

  const scalabilityWords = ANALYSIS_KEYWORDS.scalability;
  const hasScalabilityMentions = scalabilityWords.some(word => 
    `${pitch.solution} ${pitch.description}`.toLowerCase().includes(word)
  );
  const hasBusinessModel = /revenue|profit|monetization|business model|pricing|subscription/.test(
    `${pitch.solution} ${pitch.description} ${pitch.revenueProjection}`.toLowerCase()
  );
  
  let score = 25;
  let comments = [];
  
  if (hasScalabilityMentions && hasBusinessModel && pitch.category.toLowerCase() === 'technology') {
    score += 45;
    comments.push("strong scalability potential with technology-driven approach");
  } else if (hasScalabilityMentions && hasBusinessModel) {
    score += 35;
    comments.push("good scalability awareness with business model considerations");
  } else if (hasScalabilityMentions) {
    score += 20;
    comments.push("some scalability elements present");
  } else {
    score -= 10;
    comments.push("scalability path needs development");
  }
  
  // Check for growth strategy indicators
  const growthWords = ['expand', 'growth', 'scale', 'international', 'global', 'franchise'];
  const hasGrowthStrategy = growthWords.some(word => 
    `${pitch.solution} ${pitch.description}`.toLowerCase().includes(word)
  );
  
  if (hasGrowthStrategy) {
    score += 20;
    comments.push("demonstrates growth strategy thinking");
  }
  
  score = Math.max(0, Math.min(100, score));
  
  const comment = comments.length > 0 
    ? `The scalability ${comments.join(', ')}.`
    : "Scalability path requires comprehensive analysis of growth potential, business model, and expansion strategy.";
  
  return { score, comment };
}

export function generateDetailedFeedback(pitch: Pitch, shark: Shark): DetailedFeedback {
  // Check if it's a troll pitch and whether it should be rejected
  const trollCheck = detectTrollPitch(pitch);
  
  // If pitch should be rejected, throw an error to stop evaluation
  if (trollCheck.shouldReject) {
    throw new Error(trollCheck.reason);
  }
  
  let problemClarity, solutionInnovation, marketPotential, feasibility, presentation;
  
  if (trollCheck.isTroll) {
    // Give very low scores for low-quality pitches but don't reject
    problemClarity = { score: Math.floor(Math.random() * 25 + 10), comment: "The problem statement lacks clarity and depth. It needs significant improvement to demonstrate understanding of the issue." };
    solutionInnovation = { score: Math.floor(Math.random() * 25 + 10), comment: "The solution description is insufficient and doesn't demonstrate real innovation or understanding of the problem space." };
    marketPotential = { score: Math.floor(Math.random() * 25 + 10), comment: "Market analysis is inadequate. There's no evidence of understanding target audience or market dynamics." };
    feasibility = { score: Math.floor(Math.random() * 25 + 10), comment: "Implementation plan is unclear. This shows limited understanding of what it takes to build a real business." };
    presentation = { score: Math.floor(Math.random() * 25 + 10), comment: "This presentation lacks the detail and professionalism required for serious business consideration." };
  } else {
    problemClarity = analyzeProblemClarity(pitch);
    solutionInnovation = analyzeSolutionInnovation(pitch);
    marketPotential = analyzeMarketPotential(pitch);
    feasibility = analyzeFeasibility(pitch);
    presentation = analyzePresentation(pitch);
  }
  
  // Apply shark's strictness level (1-10, higher = more strict)
  const strictnessMultiplier = 1 - (shark.strictnessLevel - 5) * 0.05; // 0.75 to 1.25 range
  
  // Determine if this is a bad pitch based on main scores
  const mainScoreAvg = (problemClarity.score + solutionInnovation.score + marketPotential.score + feasibility.score + presentation.score) / 5;
  const isBadPitch = trollCheck.isTroll || mainScoreAvg < 40;
  
  // Calculate other scores with proper bad pitch handling
  const uniqueness = analyzeUniqueness(pitch, isBadPitch);
  const targetAudienceFit = analyzeTargetAudienceFit(pitch, isBadPitch);
  const scalability = analyzeScalability(pitch, isBadPitch);
  
  // Apply strictness to main scores
  const adjustedScores = {
    problemClarity: { ...problemClarity, score: Math.floor(problemClarity.score * strictnessMultiplier) },
    solutionInnovation: { ...solutionInnovation, score: Math.floor(solutionInnovation.score * strictnessMultiplier) },
    marketPotential: { ...marketPotential, score: Math.floor(marketPotential.score * strictnessMultiplier) },
    feasibility: { ...feasibility, score: Math.floor(feasibility.score * strictnessMultiplier) },
    presentation: { ...presentation, score: Math.floor(presentation.score * strictnessMultiplier) }
  };
  
  // Apply strictness to secondary scores
  const adjustedSecondaryScores = {
    uniqueness: { ...uniqueness, score: Math.floor(uniqueness.score * strictnessMultiplier) },
    targetAudienceFit: { ...targetAudienceFit, score: Math.floor(targetAudienceFit.score * strictnessMultiplier) },
    scalability: { ...scalability, score: Math.floor(scalability.score * strictnessMultiplier) }
  };
  
  // Ensure scores are within bounds
  Object.values(adjustedSecondaryScores).forEach(item => {
    item.score = Math.max(0, Math.min(100, item.score));
  });
  
  Object.values(adjustedScores).forEach(item => {
    item.score = Math.max(0, Math.min(100, item.score));
  });
  
  const allScores = {
    ...adjustedScores,
    ...adjustedSecondaryScores
  };
  
  const overallImpression = generateOverallImpression(pitch, shark, {
    problemClarity: allScores.problemClarity.score,
    solutionInnovation: allScores.solutionInnovation.score,
    marketPotential: allScores.marketPotential.score,
    feasibility: allScores.feasibility.score,
    presentation: allScores.presentation.score,
    uniqueness: allScores.uniqueness.score,
    targetAudienceFit: allScores.targetAudienceFit.score,
    scalability: allScores.scalability.score
  }, trollCheck.isTroll);
  
  const specificSuggestions = generateSpecificSuggestions(pitch, shark, trollCheck.isTroll);
  const questionsForPitcher = generateQuestions(pitch, shark, trollCheck.isTroll);
  
  return {
    ...allScores,
    overallImpression,
    specificSuggestions,
    questionsForPitcher
  };
}

function generateOverallImpression(pitch: Pitch, shark: Shark, scores: any, isTroll: boolean): string {
  const avgScore = Object.values(scores).reduce((sum: number, score: any) => sum + score, 0) / Object.keys(scores).length;
  
  if (isTroll) {
    const harshComments = [
      "This pitch needs fundamental work before it's ready for any serious consideration. The lack of detail and preparation is concerning.",
      "I'm disappointed by the lack of professionalism and depth in this submission. This needs a complete overhaul.",
      "This pitch demonstrates a fundamental misunderstanding of what makes a compelling business proposal.",
      "The presentation lacks the seriousness and depth required for business evaluation. Significant improvement needed.",
      "This submission doesn't meet the basic standards for a business pitch. Much more work is required."
    ];
    return harshComments[Math.floor(Math.random() * harshComments.length)];
  }
  
  if (avgScore >= 85) {
    return `Exceptional pitch! This ${pitch.category.toLowerCase()} solution demonstrates outstanding potential with innovative approach and strong execution. ${shark.name} sees significant investment-worthy opportunity.`;
  } else if (avgScore >= 75) {
    return `Strong pitch with solid fundamentals. The ${pitch.category.toLowerCase()} space is competitive, but your approach shows real promise with proper execution and refinements.`;
  } else if (avgScore >= 60) {
    return `Decent concept with potential, but needs significant development. The core idea has merit, but execution strategy, market approach, and business model require substantial strengthening.`;
  } else if (avgScore >= 45) {
    return `The idea shows some potential but needs major improvements across multiple areas. Consider significant revisions to problem definition, solution clarity, and market strategy.`;
  } else if (avgScore >= 30) {
    return `This pitch needs fundamental rework before it's ready for serious consideration. Major improvements required in problem identification, solution development, market analysis, and business planning.`;
  } else {
    return `I'm being honest here - this pitch is nowhere near ready for investment consideration. It needs a complete overhaul from the ground up. The lack of detail and preparation is concerning.`;
  }
}

function generateSpecificSuggestions(pitch: Pitch, shark: Shark, isTroll: boolean): string[] {
  if (isTroll) {
    return [
      "Develop a serious business concept with clear problem-solution fit",
      "Research successful business pitches to understand required components",
      "Spend significant time developing detailed problem analysis and market research",
      "Learn basic business terminology and professional presentation skills",
      "Get feedback from mentors or business advisors before resubmitting"
    ];
  }
  
  const suggestions = [];
  
  // Category-specific suggestions with higher standards
  if (pitch.category.toLowerCase() === 'technology') {
    suggestions.push("Develop a detailed technical architecture and MVP roadmap");
    suggestions.push("Conduct thorough competitive analysis of existing tech solutions");
    suggestions.push("Create user testing protocols and gather validation data");
  } else if (pitch.category.toLowerCase() === 'environment') {
    suggestions.push("Quantify environmental impact with specific, measurable metrics");
    suggestions.push("Develop partnerships with environmental organizations and regulatory bodies");
    suggestions.push("Create sustainability certification and compliance strategy");
  } else if (pitch.category.toLowerCase() === 'education') {
    suggestions.push("Conduct rigorous testing with actual students and measure learning outcomes");
    suggestions.push("Develop curriculum integration strategies for different educational systems");
    suggestions.push("Create teacher training and support programs");
  }
  
  // General suggestions based on content analysis with higher standards
  if (pitch.problemSolved.length < 150) {
    suggestions.push("Significantly expand problem statement with market research, statistics, and specific examples");
  }
  
  if (pitch.solution.length < 200) {
    suggestions.push("Provide much more detailed explanation of solution mechanics, implementation, and technical specifications");
  }
  
  if (!pitch.targetAudience.includes('specific') && pitch.targetAudience.split(' ').length < 4) {
    suggestions.push("Develop comprehensive customer personas with detailed demographic and psychographic analysis");
  }
  
  // Shark personality-based suggestions with expertise focus
  if (shark.personality.includes('Tech')) {
    suggestions.push("Develop detailed technical specifications and scalability architecture");
    suggestions.push("Create intellectual property protection strategy");
  } else if (shark.personality.includes('Business')) {
    suggestions.push("Develop comprehensive financial projections and unit economics analysis");
    suggestions.push("Create detailed go-to-market strategy with customer acquisition cost analysis");
  } else if (shark.personality.includes('Creative')) {
    suggestions.push("Develop innovative marketing strategies and brand differentiation approach");
    suggestions.push("Create user experience design that sets you apart from competitors");
  } else if (shark.personality.includes('Sustainability')) {
    suggestions.push("Develop measurable impact metrics and sustainability reporting framework");
    suggestions.push("Create partnerships with environmental and social impact organizations");
  }
  
  return suggestions.slice(0, 5); // Limit to 5 suggestions
}

function generateQuestions(pitch: Pitch, shark: Shark, isTroll: boolean): string[] {
  if (isTroll) {
    return [
      "Do you understand what a professional business pitch should contain?",
      "Have you done any research on this business concept?",
      "What specific steps will you take to improve this pitch?",
      "Are you committed to developing this into a serious business proposal?"
    ];
  }
  
  const questions = [];
  
  // Universal challenging questions
  questions.push("What specific evidence do you have that customers will pay for this solution?");
  questions.push("How will you measure success and what are your key performance indicators?");
  
  // Category-specific challenging questions
  if (pitch.category.toLowerCase() === 'technology') {
    questions.push("What are the most significant technical risks and how will you mitigate them?");
    questions.push("How will you protect your intellectual property and maintain competitive advantage?");
    questions.push("What's your strategy for handling rapid technological changes in your field?");
  } else if (pitch.category.toLowerCase() === 'environment') {
    questions.push("How will you quantify and verify your environmental impact claims?");
    questions.push("What regulatory challenges do you anticipate and how will you address them?");
    questions.push("How will you scale impact while maintaining environmental integrity?");
  } else if (pitch.category.toLowerCase() === 'education') {
    questions.push("What peer-reviewed research supports your educational approach?");
    questions.push("How will you adapt to different learning styles and educational systems globally?");
    questions.push("What evidence do you have that this improves learning outcomes better than existing methods?");
  } else if (pitch.category.toLowerCase() === 'health') {
    questions.push("What clinical evidence supports your health claims and safety profile?");
    questions.push("How will you navigate complex healthcare regulations and compliance requirements?");
    questions.push("What's your strategy for building trust with healthcare professionals and patients?");
  }
  
  // Shark personality-based challenging questions
  if (shark.personality.includes('Business')) {
    questions.push("What's your customer acquisition cost and lifetime value analysis?");
    questions.push("How will you compete against well-funded established players in this market?");
    questions.push("What's your detailed financial model and path to profitability?");
  } else if (shark.personality.includes('Creative')) {
    questions.push("How will you create an emotional connection with users that drives loyalty?");
    questions.push("What creative partnerships could accelerate your market penetration?");
    questions.push("How will you maintain innovation momentum as you scale?");
  } else if (shark.personality.includes('Tech')) {
    questions.push("What's your technology roadmap for the next 3-5 years?");
    questions.push("How will you attract and retain top technical talent?");
    questions.push("What's your strategy for handling cybersecurity and data privacy concerns?");
  }
  
  return questions.slice(0, 4); // Limit to 4 questions
}

export function generatePitchAnalysis(pitch: Pitch, scores: SharkScore[]): PitchAnalysis {
  const avgScores = {
    problemClarity: scores.reduce((sum, s) => sum + s.detailedFeedback.problemClarity.score, 0) / scores.length,
    solutionInnovation: scores.reduce((sum, s) => sum + s.detailedFeedback.solutionInnovation.score, 0) / scores.length,
    marketPotential: scores.reduce((sum, s) => sum + s.detailedFeedback.marketPotential.score, 0) / scores.length,
    feasibility: scores.reduce((sum, s) => sum + s.detailedFeedback.feasibility.score, 0) / scores.length,
    presentation: scores.reduce((sum, s) => sum + s.detailedFeedback.presentation.score, 0) / scores.length,
    uniqueness: scores.reduce((sum, s) => sum + s.detailedFeedback.uniqueness.score, 0) / scores.length,
    targetAudienceFit: scores.reduce((sum, s) => sum + s.detailedFeedback.targetAudienceFit.score, 0) / scores.length,
    scalability: scores.reduce((sum, s) => sum + s.detailedFeedback.scalability.score, 0) / scores.length,
  };
  
  const strengths = [];
  const weaknesses = [];
  const opportunities = [];
  
  // Stricter thresholds for strengths
  if (avgScores.problemClarity >= 80) strengths.push("Exceptional problem identification and analysis");
  else if (avgScores.problemClarity >= 70) strengths.push("Clear problem identification");
  
  if (avgScores.solutionInnovation >= 80) strengths.push("Highly innovative solution approach");
  else if (avgScores.solutionInnovation >= 70) strengths.push("Innovative solution elements");
  
  if (avgScores.marketPotential >= 80) strengths.push("Strong market opportunity with clear potential");
  else if (avgScores.marketPotential >= 70) strengths.push("Good market opportunity");
  
  if (avgScores.feasibility >= 80) strengths.push("Well-planned implementation strategy");
  else if (avgScores.feasibility >= 70) strengths.push("Practical implementation approach");
  
  if (avgScores.presentation >= 80) strengths.push("Professional and comprehensive presentation");
  else if (avgScores.presentation >= 70) strengths.push("Well-structured presentation");
  
  if (avgScores.uniqueness >= 80) strengths.push("Strong competitive differentiation");
  if (avgScores.targetAudienceFit >= 80) strengths.push("Excellent target market alignment");
  if (avgScores.scalability >= 80) strengths.push("Strong scalability potential");
  
  // Stricter thresholds for weaknesses
  if (avgScores.problemClarity < 60) weaknesses.push("Problem statement requires significant clarification and depth");
  if (avgScores.solutionInnovation < 60) weaknesses.push("Solution lacks sufficient innovation and differentiation");
  if (avgScores.marketPotential < 60) weaknesses.push("Market potential analysis needs substantial improvement");
  if (avgScores.feasibility < 60) weaknesses.push("Implementation feasibility has major concerns");
  if (avgScores.presentation < 60) weaknesses.push("Presentation needs significant improvement in detail and professionalism");
  if (avgScores.uniqueness < 60) weaknesses.push("Competitive differentiation is insufficient");
  if (avgScores.targetAudienceFit < 60) weaknesses.push("Target audience definition is too vague");
  if (avgScores.scalability < 60) weaknesses.push("Scalability strategy needs major development");
  
  // Generate opportunities based on category and performance
  if (pitch.category.toLowerCase() === 'technology') {
    opportunities.push("Leverage emerging technology trends and AI integration");
    opportunities.push("Develop strategic partnerships with tech giants");
    opportunities.push("Explore international market expansion opportunities");
  }
  if (pitch.category.toLowerCase() === 'environment') {
    opportunities.push("Align with global sustainability initiatives and ESG investing");
    opportunities.push("Access green funding and government environmental programs");
    opportunities.push("Partner with corporations seeking sustainability solutions");
  }
  if (pitch.category.toLowerCase() === 'education') {
    opportunities.push("Capitalize on digital transformation in education");
    opportunities.push("Partner with educational institutions and government programs");
    opportunities.push("Expand to corporate training and professional development markets");
  }
  
  opportunities.push("Develop strategic partnerships with industry leaders");
  opportunities.push("Explore additional revenue streams and business model innovations");
  
  const overallScore = Object.values(avgScores).reduce((sum, score) => sum + score, 0) / Object.keys(avgScores).length;
  
  let overallRecommendation;
  let riskAssessment;
  
  if (overallScore >= 85) {
    overallRecommendation = "Highly recommended for immediate development and investment consideration. Exceptional potential for success with strong fundamentals across all areas.";
    riskAssessment = "Low risk - Strong foundation with clear path to success";
  } else if (overallScore >= 75) {
    overallRecommendation = "Recommended for development with focused improvements in identified weak areas. Strong potential with proper execution.";
    riskAssessment = "Medium-low risk - Good foundation with some areas needing attention";
  } else if (overallScore >= 65) {
    overallRecommendation = "Conditionally recommended with significant improvements required. Core concept has merit but needs substantial development.";
    riskAssessment = "Medium risk - Requires significant improvements before proceeding";
  } else if (overallScore >= 50) {
    overallRecommendation = "Not recommended in current form. Requires major revisions across multiple areas before reconsidering.";
    riskAssessment = "High risk - Major improvements needed across multiple areas";
  } else {
    overallRecommendation = "Not recommended. Fundamental rethinking required across all aspects of the business concept.";
    riskAssessment = "Very high risk - Requires complete reconceptualization";
  }
  
  return {
    strengths,
    weaknesses,
    opportunities,
    marketPotential: Math.round(avgScores.marketPotential),
    innovationScore: Math.round(avgScores.solutionInnovation),
    feasibilityScore: Math.round(avgScores.feasibility),
    presentationScore: Math.round(avgScores.presentation),
    businessViability: Math.round((avgScores.marketPotential + avgScores.feasibility + avgScores.scalability) / 3),
    competitiveAdvantage: Math.round((avgScores.uniqueness + avgScores.solutionInnovation) / 2),
    overallRecommendation,
    riskAssessment
  };
}