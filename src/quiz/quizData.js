// Quiz Question Types
export const QUESTION_TYPES = {
  MCQ: 'mcq',
  LIKERT: 'likert'
};

// Personality Dimensions
export const DIMENSIONS = {
  STRATEGY: 'strategy',
  COMMUNICATION: 'communication',
  PREPARATION: 'preparation',
  STYLE: 'style'
};

// Quiz Questions
export const questions = [
  {
    id: 'q1',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I prefer to plan every argument in detail before the debate starts',
    options: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ]
  },
  {
    id: 'q2',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'When making an argument, I focus most on:',
    options: [
      { 
        value: 'data', 
        label: 'Facts and statistics',
        scores: { strategy: 2, communication: 3 }
      },
      { 
        value: 'emotion', 
        label: 'Emotional appeals and stories',
        scores: { communication: -2, style: 2 }
      },
      { 
        value: 'logic', 
        label: 'Logical reasoning chains',
        scores: { strategy: 3, communication: 2 }
      },
      { 
        value: 'examples', 
        label: 'Real-world examples',
        scores: { communication: 1, preparation: 2 }
      }
    ]
  },
  {
    id: 'q3',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I spend hours researching topics before a debate',
    options: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ]
  },
  {
    id: 'q4',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.STYLE,
    text: 'In a heated debate, I tend to:',
    options: [
      { 
        value: 'aggressive', 
        label: 'Stay assertive and push my points',
        scores: { style: 3, strategy: 1 }
      },
      { 
        value: 'collaborative', 
        label: 'Find common ground and build consensus',
        scores: { style: -3, communication: 2 }
      },
      { 
        value: 'analytical', 
        label: 'Break down their arguments logically',
        scores: { strategy: 2, communication: 2 }
      },
      { 
        value: 'adaptive', 
        label: 'Adjust my approach based on the situation',
        scores: { preparation: -1, style: 0 }
      }
    ]
  },
  {
    id: 'q5',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I often change my strategy mid-debate based on how things are going',
    options: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ]
  },
  {
    id: 'q6',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'My speaking style is best described as:',
    options: [
      { 
        value: 'fast', 
        label: 'Fast-paced and energetic',
        scores: { communication: -2, style: 2 }
      },
      { 
        value: 'measured', 
        label: 'Measured and deliberate',
        scores: { communication: 3, strategy: 1 }
      },
      { 
        value: 'passionate', 
        label: 'Passionate and expressive',
        scores: { communication: -1, style: 1 }
      },
      { 
        value: 'technical', 
        label: 'Technical and precise',
        scores: { communication: 2, preparation: 2 }
      }
    ]
  },
  {
    id: 'q7',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I keep detailed notes and evidence files organized',
    options: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ]
  },
  {
    id: 'q8',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.STYLE,
    text: 'When my opponent makes a strong point, I:',
    options: [
      { 
        value: 'counter', 
        label: 'Immediately counter with my own point',
        scores: { style: 3, strategy: 1 }
      },
      { 
        value: 'acknowledge', 
        label: 'Acknowledge it and build from there',
        scores: { style: -2, communication: 2 }
      },
      { 
        value: 'reframe', 
        label: 'Reframe it to support my case',
        scores: { strategy: 3, communication: 1 }
      },
      { 
        value: 'minimize', 
        label: 'Point out its limitations',
        scores: { style: 2, strategy: 2 }
      }
    ]
  },
  {
    id: 'q9',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I use humor and personality to connect with judges',
    options: [
      { value: 1, label: 'Strongly Disagree' },
      { value: 2, label: 'Disagree' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Agree' },
      { value: 5, label: 'Strongly Agree' }
    ]
  },
  {
    id: 'q10',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.PREPARATION,
    text: 'My ideal prep time before a debate is:',
    options: [
      { 
        value: 'minimal', 
        label: 'As little as possible - I work best spontaneously',
        scores: { preparation: -3, strategy: -1 }
      },
      { 
        value: 'moderate', 
        label: '30 minutes to an hour - enough to get oriented',
        scores: { preparation: 1, strategy: 1 }
      },
      { 
        value: 'extensive', 
        label: 'Several hours - I want to be fully prepared',
        scores: { preparation: 3, strategy: 2 }
      },
      { 
        value: 'continuous', 
        label: 'Ongoing - I prep constantly between rounds',
        scores: { preparation: 4, strategy: 1 }
      }
    ]
  }
];

// Personality Types
export const personalityTypes = {
  'strategic-analyst': {
    id: 'strategic-analyst',
    name: 'The Strategic Analyst',
    description: 'You approach debates with meticulous planning and logical precision. Every argument is carefully crafted, every piece of evidence strategically placed. You thrive on preparation and structured reasoning.',
    traits: ['Methodical', 'Data-driven', 'Prepared', 'Logical'],
    strengths: [
      'Exceptional preparation and research',
      'Clear, structured arguments',
      'Strong evidence management',
      'Consistent performance'
    ],
    advice: 'While your preparation is admirable, remember to stay flexible when opponents surprise you. Sometimes the best argument emerges in the moment.',
    icon: '🎯',
    color: '#3B82F6'
  },
  'spontaneous-creator': {
    id: 'spontaneous-creator',
    name: 'The Spontaneous Creator',
    description: 'You shine brightest in the heat of the moment, crafting arguments on the fly with creativity and adaptability. Your quick thinking and ability to read the room make you a formidable opponent.',
    traits: ['Adaptive', 'Quick-thinking', 'Creative', 'Flexible'],
    strengths: [
      'Excellent in rebuttals',
      'Reads judges and opponents well',
      'Creates novel arguments',
      'Thrives under pressure'
    ],
    advice: 'Your adaptability is a superpower, but don\'t underestimate the value of preparation. A strong foundation makes your spontaneity even more effective.',
    icon: '⚡',
    color: '#F59E0B'
  },
  'passionate-advocate': {
    id: 'passionate-advocate',
    name: 'The Passionate Advocate',
    description: 'You debate with heart and conviction, making emotional connections that resonate with judges. Your expressive style and authentic delivery make your arguments memorable and compelling.',
    traits: ['Expressive', 'Persuasive', 'Authentic', 'Engaging'],
    strengths: [
      'Strong emotional appeals',
      'Memorable performances',
      'Connects with audiences',
      'Passionate delivery'
    ],
    advice: 'Your passion is infectious, but balance it with solid evidence and logic. The most powerful speeches combine emotion with reason.',
    icon: '🔥',
    color: '#EF4444'
  },
  'collaborative-diplomat': {
    id: 'collaborative-diplomat',
    name: 'The Collaborative Diplomat',
    description: 'You excel at finding common ground and building consensus. Your respectful approach and ability to acknowledge opposing viewpoints make you a sophisticated debater who wins through nuance.',
    traits: ['Diplomatic', 'Respectful', 'Nuanced', 'Thoughtful'],
    strengths: [
      'Sophisticated argumentation',
      'Acknowledges complexity',
      'Builds credibility',
      'Professional demeanor'
    ],
    advice: 'Your diplomatic style is valuable, but remember that debate sometimes requires assertiveness. Don\'t be afraid to push back firmly when needed.',
    icon: '🤝',
    color: '#10B981'
  },
  'technical-expert': {
    id: 'technical-expert',
    name: 'The Technical Expert',
    description: 'You are the master of details, evidence, and technical argumentation. Your deep knowledge and precise communication style make you incredibly credible and hard to refute.',
    traits: ['Precise', 'Knowledgeable', 'Thorough', 'Credible'],
    strengths: [
      'Deep topic knowledge',
      'Excellent evidence usage',
      'Technical precision',
      'High credibility'
    ],
    advice: 'Your expertise is impressive, but remember to make it accessible. The best technical debaters explain complex ideas in ways everyone can understand.',
    icon: '🔬',
    color: '#8B5CF6'
  },
  'energetic-performer': {
    id: 'energetic-performer',
    name: 'The Energetic Performer',
    description: 'You bring energy and charisma to every debate. Your dynamic presence and engaging delivery style captivate judges and make even complex arguments feel accessible and exciting.',
    traits: ['Charismatic', 'Energetic', 'Engaging', 'Dynamic'],
    strengths: [
      'Captivating presence',
      'Excellent delivery',
      'Makes arguments memorable',
      'Energizes the room'
    ],
    advice: 'Your energy is magnetic, but ensure substance matches style. Channel that dynamism into well-structured arguments for maximum impact.',
    icon: '🌟',
    color: '#EC4899'
  },
  'balanced-tactician': {
    id: 'balanced-tactician',
    name: 'The Balanced Tactician',
    description: 'You strike the perfect balance between preparation and adaptability, logic and emotion, assertiveness and diplomacy. Your well-rounded approach makes you competitive in any debate format.',
    traits: ['Versatile', 'Balanced', 'Adaptable', 'Well-rounded'],
    strengths: [
      'Adapts to any situation',
      'No major weaknesses',
      'Consistent performance',
      'Works well with any partner'
    ],
    advice: 'Your versatility is valuable, but consider developing a signature strength. Sometimes being exceptional at one thing beats being good at everything.',
    icon: '⚖️',
    color: '#6366F1'
  },
  'aggressive-competitor': {
    id: 'aggressive-competitor',
    name: 'The Aggressive Competitor',
    description: 'You debate to win, bringing intensity and assertiveness to every round. Your competitive fire and willingness to engage directly make you a formidable opponent who never backs down.',
    traits: ['Assertive', 'Competitive', 'Bold', 'Confident'],
    strengths: [
      'Strong rebuttals',
      'Confident delivery',
      'Takes control of rounds',
      'Intimidates opponents'
    ],
    advice: 'Your confidence is powerful, but ensure it doesn\'t cross into aggression. The best debaters are assertive while remaining respectful.',
    icon: '⚔️',
    color: '#DC2626'
  }
};

// Scoring Algorithm
export function calculatePersonality(answers) {
  // Initialize dimension scores
  const dimensionScores = {
    [DIMENSIONS.STRATEGY]: 0,
    [DIMENSIONS.COMMUNICATION]: 0,
    [DIMENSIONS.PREPARATION]: 0,
    [DIMENSIONS.STYLE]: 0
  };
  
  // Calculate scores for each dimension
  questions.forEach(question => {
    const answer = answers[question.id];
    if (answer === undefined) return;
    
    if (question.type === QUESTION_TYPES.LIKERT) {
      // For Likert scales, normalize to -2 to +2 range (3 is neutral)
      const normalizedScore = answer - 3;
      dimensionScores[question.dimension] += normalizedScore;
    } else if (question.type === QUESTION_TYPES.MCQ) {
      // For MCQ, use the scores object from the selected option
      const selectedOption = question.options.find(opt => opt.value === answer);
      if (selectedOption && selectedOption.scores) {
        Object.entries(selectedOption.scores).forEach(([dim, score]) => {
          dimensionScores[dim] += score;
        });
      }
    }
  });
  
  // Normalize scores to 0-10 scale for display
  const normalizedScores = {};
  Object.entries(dimensionScores).forEach(([dimension, score]) => {
    // Map roughly from -20 to +20 range to 0-10
    normalizedScores[dimension] = Math.max(0, Math.min(10, (score + 20) / 4));
  });
  
  // Determine personality type based on dimension combinations
  const personalityId = determinePersonalityType(dimensionScores);
  
  return {
    personalityType: personalityTypes[personalityId],
    dimensionScores: normalizedScores,
    rawScores: dimensionScores
  };
}

function determinePersonalityType(scores) {
  const { strategy, communication, preparation, style } = scores;
  
  // High strategy + High preparation = Strategic Analyst
  if (strategy > 3 && preparation > 3) {
    return 'strategic-analyst';
  }
  
  // Low preparation + Low strategy = Spontaneous Creator
  if (strategy < -2 && preparation < -2) {
    return 'spontaneous-creator';
  }
  
  // High style (aggressive) + High strategy = Aggressive Competitor
  if (style > 4 && strategy > 2) {
    return 'aggressive-competitor';
  }
  
  // Low style (collaborative) + High communication = Collaborative Diplomat
  if (style < -2 && communication > 2) {
    return 'collaborative-diplomat';
  }
  
  // High preparation + High communication = Technical Expert
  if (preparation > 4 && communication > 3) {
    return 'technical-expert';
  }
  
  // Low communication (expressive) + High style = Passionate Advocate
  if (communication < -2 && style > 2) {
    return 'passionate-advocate';
  }
  
  // Low communication (expressive) + Low style = Energetic Performer
  if (communication < -2 && style < 0) {
    return 'energetic-performer';
  }
  
  // Everything else = Balanced Tactician
  return 'balanced-tactician';
}

// Get dimension names for display
export function getDimensionLabel(dimension) {
  const labels = {
    [DIMENSIONS.STRATEGY]: 'Strategic Planning',
    [DIMENSIONS.COMMUNICATION]: 'Communication Style',
    [DIMENSIONS.PREPARATION]: 'Preparation Level',
    [DIMENSIONS.STYLE]: 'Debate Style'
  };
  return labels[dimension] || dimension;
}

// Get dimension descriptions
export function getDimensionDescription(dimension, score) {
  const descriptions = {
    [DIMENSIONS.STRATEGY]: {
      low: 'Spontaneous & Adaptive',
      mid: 'Balanced Approach',
      high: 'Strategic & Planned'
    },
    [DIMENSIONS.COMMUNICATION]: {
      low: 'Expressive & Emotional',
      mid: 'Versatile Style',
      high: 'Analytical & Measured'
    },
    [DIMENSIONS.PREPARATION]: {
      low: 'Minimal Prep',
      mid: 'Moderate Prep',
      high: 'Extensive Prep'
    },
    [DIMENSIONS.STYLE]: {
      low: 'Collaborative',
      mid: 'Balanced',
      high: 'Assertive'
    }
  };
  
  const level = score < 4 ? 'low' : score > 6 ? 'high' : 'mid';
  return descriptions[dimension]?.[level] || '';
}
