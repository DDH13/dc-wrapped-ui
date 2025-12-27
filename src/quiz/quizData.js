// Quiz Question Types
export const QUESTION_TYPES = {
  MCQ: 'mcq',
  LIKERT: 'likert'
};

// Personality Dimensions
export const DIMENSIONS = {
  STRATEGY: 'strategy',
  MATTER: 'matter',
  METHOD: 'method',
  MANNER: 'manner'
};


export const PERSONALITY_TYPE_TITLES = {
  IMPROVISER: 'The Improviser',
  VISIONARY: 'The Visionary',
  MAVERICK: 'The Maverick',
  SHOWRUNNER: 'The Showrunner',
  STRATEGIST: 'The Strategist',
  DUELIST: 'The Duelist',
  MERCENARY: 'The Mercenary',
  SENTINEL: 'The Sentinel',
  DISRUPTOR: 'The Disruptor',
  INNOVATOR: 'The Innovator',
  HUNTER: 'The Hunter',
  ARCHITECT: 'The Architect',
  ANALYST: 'The Analyst',
  GUARDIAN: 'The Guardian',
  ASSASSIN: 'The Assassin',
  FORTRESS: 'The Fortress'
};


export const questions = [
  // --- MANNER DIMENSION (Flashy vs Technical) ---
  {
    id: 'man1',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE, // Mapped to Manner
    text: 'Sometimes simplifying analysis is worth it to make a speech feel memorable and emotionally engaging.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } }, // Very Technical
      { value: 2, label: 'Disagree', scores: { manner: -25 } },      // Technical
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },         // Flashy
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }    // Very Flashy
    ]
  },
  {
    id: 'man2',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'Clear structure matters more than delivery style.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: 50 } }, // Very Flashy
      { value: 2, label: 'Disagree', scores: { manner: 25 } },      // Flashy
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: -25 } },        // Technical
      { value: 5, label: 'Strongly Agree', scores: { manner: -50 } }   // Very Technical
    ]
  },
  {
    id: 'man3',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'I make a conscious effort to include humour and analogies in my speeches.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man4',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'I sometimes prioritise strong rhetoric over making sure my argument is logically sound',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man5',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'How the core of the argument is conveyed to the judge is more important than clearly defined levels of analysis.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man6',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'If I could win debates by aura farming instead of out-reasoning my opponents, I would do it.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man7',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'Using strong rhetoric to establish favourable framing is more important than covering all logical gaps in a speech.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man8',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'Technical explanations and careful weighing are more persuasive than painting a picture of real world scenarios or hypotheticals',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: 50 } },
      { value: 2, label: 'Disagree', scores: { manner: 25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: -50 } }
    ]
  },
  {
    id: 'man9',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'I am conscious of my tone, pacing, and emphasis while speaking',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man10',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'You often crack a few risky jokes if you know the judge will be cool with it',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: -50 } },
      { value: 2, label: 'Disagree', scores: { manner: -25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: 50 } }
    ]
  },
  {
    id: 'man11',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STYLE,
    text: 'I feel nervous when I don’t have my entire speech mapped out after 90 seconds',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { manner: 50 } },
      { value: 2, label: 'Disagree', scores: { manner: 25 } },
      { value: 3, label: 'Neutral', scores: { manner: 0 } },
      { value: 4, label: 'Agree', scores: { manner: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { manner: -50 } }
    ]
  },
  {
    id: 'man12',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.STYLE,
    text: 'You are going first and opposing a motion about cutting welfare spending. How would you contextualise the debate?',
    options: [
      { 
        value: 'emotional', 
        label: 'Think about the children!!!', 
        scores: { manner: 50 } // Very Flashy
      },
      { 
        value: 'thematic', 
        label: 'Talk about wealth inequality', 
        scores: { manner: -25 } // Technical 
      },
      { 
        value: 'humorous', 
        label: 'Crack a joke about a rich kid in the proposing side', 
        scores: { manner: 25 } // Flashy 
      },
      { 
        value: 'structured', 
        label: 'Setup, framing, definitions, nothing too fancy', 
        scores: { manner: -50 } // Very Technical 
      }
    ]
  },
  // --- MATTER DIMENSION (Creative vs Methodical) ---
  {
    id: 'mat1',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION, // Mapped to Matter
    text: 'My best arguments usually come from sudden insights or intuitive leaps rather than step-by-step planning.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: -50 } }, // Very Methodical
      { value: 2, label: 'Disagree', scores: { matter: -25 } },      // Methodical
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: 25 } },         // Creative
      { value: 5, label: 'Strongly Agree', scores: { matter: 50 } }    // Very Creative
    ]
  },
  {
    id: 'mat2',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I prefer breaking arguments down into clear premises and conclusions before presenting them.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: 50 } }, // Very Creative
      { value: 2, label: 'Disagree', scores: { matter: 25 } },      // Creative
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: -25 } },        // Methodical
      { value: 5, label: 'Strongly Agree', scores: { matter: -50 } }   // Very Methodical
    ]
  },
  {
    id: 'mat3',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I often come up with unconventional angles that others in the room don’t immediately see.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: -50 } },
      { value: 2, label: 'Disagree', scores: { matter: -25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: 50 } }
    ]
  },
  {
    id: 'mat4',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I feel more confident responding when I can follow a structured checklist or framework.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: 50 } },
      { value: 2, label: 'Disagree', scores: { matter: 25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: -50 } }
    ]
  },
  {
    id: 'mat5',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I enjoy setting up the debate in unexpected ways to gain strategic advantage.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: -50 } },
      { value: 2, label: 'Disagree', scores: { matter: -25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: 50 } }
    ]
  },
  {
    id: 'mat6',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I rely on my matter file and established principles when constructing my arguments.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: 50 } },
      { value: 2, label: 'Disagree', scores: { matter: 25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: -50 } }
    ]
  },
  {
    id: 'mat7',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'When we’re running out of prep time, I trust my instincts more than structured reasoning.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: -50 } },
      { value: 2, label: 'Disagree', scores: { matter: -25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: 50 } }
    ]
  },
  {
    id: 'mat8',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I would rather deliver fewer arguments that are carefully organized than many arguments that cover multiple themes.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: 50 } },
      { value: 2, label: 'Disagree', scores: { matter: 25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: -50 } }
    ]
  },
  {
    id: 'mat9',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.PREPARATION,
    text: 'I like experimenting with novel arguments or approaches to doing speeches during practices to test what sticks.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { matter: -50 } },
      { value: 2, label: 'Disagree', scores: { matter: -25 } },
      { value: 3, label: 'Neutral', scores: { matter: 0 } },
      { value: 4, label: 'Agree', scores: { matter: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { matter: 50 } }
    ]
  },
  {
    id: 'mat10',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.PREPARATION,
    text: 'The motion is “This house prefers the use of jury trials over bench trials.” What is the first thing you think about when coming up with arguments?',
    options: [
      { 
        value: 'pillars', 
        label: 'Pillars of justice', 
        scores: { matter: -50 } // Very Methodical
      },
      { 
        value: 'cases', 
        label: 'Identifying what kind of cases would be affected by the motion', 
        scores: { matter: -25 } // Methodical
      },
      { 
        value: 'stakeholder', 
        label: 'Try and find a stakeholder uniquely affected by this motion', 
        scores: { matter: 50 } // Very Creative
      }
    ]
  },
  // --- METHOD DIMENSION (Adaptive vs Rigid) ---
  {
    id: 'meth1',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION, // Mapped to Method
    text: 'The way I structure my speech rarely depends on the flow of the debate.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } }, // Very Adaptive
      { value: 2, label: 'Disagree', scores: { method: 25 } },      // Adaptive
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },        // Rigid
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }   // Very Rigid
    ]
  },
  {
    id: 'meth2',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I often finalise my speech structure during the previous speaker’s speech depending on what they say.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: -50 } },
      { value: 2, label: 'Disagree', scores: { method: -25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: 50 } }
    ]
  },
  {
    id: 'meth3',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I often spend extra time on signposting and transitions between different sections of my speech.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth4',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I sometimes create content on the fly for POI responses instead of defaulting back to our main talking points.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: -50 } },
      { value: 2, label: 'Disagree', scores: { method: -25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: 50 } }
    ]
  },
  {
    id: 'meth5',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I rarely deviate from my notes mid-speech.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth6',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I’m uncomfortable outside my usual speaker position.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth7',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I feel most confident when I can map out a consistent internal structure for each speech before entering the round.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth8',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I avoid independently adjusting our strategy beyond what was discussed in prep.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth9',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I think keeping a fixed, predictable speech structure helps judges follow and appreciate my case.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth10',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'Clash point analysis and thematic rebuttal are overrated.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { method: 50 } },
      { value: 2, label: 'Disagree', scores: { method: 25 } },
      { value: 3, label: 'Neutral', scores: { method: 0 } },
      { value: 4, label: 'Agree', scores: { method: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { method: -50 } }
    ]
  },
  {
    id: 'meth11',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'You have a case with arguments covering economy, social justice and the environment as themes. How would you prioritise the arguments?',
    options: [
      { value: 'vulnerable', label: 'Most vulnerable stakeholder', scores: { method: -25 } }, // Rigid
      { value: 'severity', label: 'Severity of impact', scores: { method: -25 } },           // Rigid
      { value: 'analysis', label: 'Do the arguments that you have the best analysis for first', scores: { method: 25 } }, // Flexible
      { value: 'unsure', label: 'Can’t say for sure', scores: { method: 25 } }               // Flexible
    ]
  },
  {
    id: 'meth12',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'You are going prop 3, and opp 2 has given 4 distinct themes of analysis. How do you structure your speech?',
    options: [
      { value: 'flip', label: 'Try and flip some of the exact themes and then cover the rest in your clashes', scores: { method: 50 } }, // Flexible
      { value: 'simplify', label: 'Simplify the debate into two clash points', scores: { method: -50 } }, // Rigid
      { value: 'general', label: 'Do some general response for the new content in opp 2 and address the rest in your clashes', scores: { method: -25 } } // Rigid
    ]
  },
  // --- STRATEGY DIMENSION (Offense vs Defense) ---
  {
    id: 's1',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: "I find it more satisfying to point out a logical fallacy in an opponent's case than to add a new layer to my own.",
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense 
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }    // Offense
    ]
  },
  {
    id: 's2',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I spend more time in prep thinking about how to resist potential pre-emptives than how to rebut others.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: 50 } },  // Offense
      { value: 2, label: 'Disagree', scores: { strategy: 25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: -50 } }    // Defense 
    ]
  },
  {
    id: 's3',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: "Even if my own case is simple, I can win by showing why the other teams' arguments cannot possibly stand.",
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }     // Offense 
    ]
  },
  {
    id: 's4',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: "I feel vulnerable if I haven't spent significant time pre-empting my own arguments.",
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: 50 } }, // Offense
      { value: 2, label: 'Disagree', scores: { strategy: 25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: -50 } }    // Defense 
    ]
  },
  {
    id: 's5',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I prefer speaker positions that allow me to spend the majority of my time on rebuttal and clash.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }     // Offense 
    ]
  },
  {
    id: 's6',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'A "winning" speech is one where your team\'s constructive material remains completely standing by the end of the round.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: 50 } }, // Offense
      { value: 2, label: 'Disagree', scores: { strategy: 25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: -50 } }    // Defense
    ]
  },
  {
    id: 's7',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I am comfortable winning a "messy" round by simply being the most aggressive team in the room.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }     // Offense
    ]
  },
  {
    id: 's8',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I prioritize burden-pushing (telling the other team what they must prove) over expanding my own constructive points.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }     // Offense
    ]
  },
  {
    id: 's9',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'In my speech I would rather have three minutes of solid, unshakeable constructive material than three minutes of devastating rebuttal.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: 50 } }, // Offense
      { value: 2, label: 'Disagree', scores: { strategy: 25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: -25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: -50 } }    // Defense
    ]
  },
  {
    id: 's10',
    type: QUESTION_TYPES.LIKERT,
    dimension: DIMENSIONS.STRATEGY,
    text: 'I often use POIs to trap opponents in contradictions rather than to clarify my own position.',
    options: [
      { value: 1, label: 'Strongly Disagree', scores: { strategy: -50 } }, // Defense
      { value: 2, label: 'Disagree', scores: { strategy: -25 } },
      { value: 3, label: 'Neutral', scores: { strategy: 0 } },
      { value: 4, label: 'Agree', scores: { strategy: 25 } },
      { value: 5, label: 'Strongly Agree', scores: { strategy: 50 } }     // Offense
    ]
  },
  {
    id: 's11',
    type: QUESTION_TYPES.MCQ,
    dimension: DIMENSIONS.STRATEGY,
    text: 'The opposition has just delivered a surprising new argument. What is your immediate reaction?',
    options: [
      { 
        value: 'counter-attack', 
        label: 'Find the logical hole and tear it down immediately', 
        scores: { strategy: 50 } // Offense
      },
      { 
        value: 'fortify', 
        label: 'Explain why your existing case already accounts for or outweighs this point', 
        scores: { strategy: -50 } // Defense
      },
      { 
        value: 'clash', 
        label: 'Frame the debate so their argument becomes irrelevant to the main criteria', 
        scores: { strategy: 25 } // Offense/Adaptive
      }
    ]
  }
];


// Personality Types
// Personality Types - 16 Unique Archetypes
export const personalityTypes = {
  // --- FLASHY GROUP ---
  'improviser': {
    id: 'improviser',
    name: 'The Improviser',
    description: 'Flashy · Creative · Adaptive · Offense. You think fast, reframe on the fly, and win rounds by energy and insight.',
    traits: ['Energetic', 'Creative', 'Adaptive', 'High-Pressure'],
    strengths: ['Quick reframing', 'High-energy delivery', 'Adaptability', 'Pressure'],
    advice: 'Your spontaneity is your strength. Ensure your creative reframes are grounded in solid logic.',
    icon: '⚡',
    color: '#F59E0B',
    code: 'FCAO'
  },
  'visionary': {
    id: 'visionary',
    name: 'The Visionary',
    description: 'Flashy · Creative · Rigid · Defense. You paint a vivid, compelling picture and refuse to let the opposition distract from that vision.',
    traits: ['Vivid', 'Compelling', 'Focused', 'Creative'],
    strengths: ['Vivid case painting', 'Compelling narrative', 'Focus control', 'Vision maintenance'],
    advice: 'Your vision is captivating. Be ready to defend the core of your narrative against technical nitpicking.',
    icon: '🎨',
    color: '#EC4899',
    code: 'FCRD'
  },
  'maverick': {
    id: 'maverick',
    name: 'The Maverick',
    description: 'Flashy · Creative · Adaptive · Defense. A "chaos agent" who protects an unconventional case through wit and unexpected framing.',
    traits: ['Chaotic', 'Witty', 'High-Energy', 'Defensive Framing'],
    strengths: ['Narrative protection', 'Witty reframing', 'Chaos management', 'Unique perspective'],
    advice: 'Your chaos is a shield. Channel it strategically so judges understand the intent behind the subversion.',
    icon: '🌪️',
    color: '#F97316',
    code: 'FCAD'
  },
  'showrunner': {
    id: 'showrunner',
    name: 'The Showrunner',
    description: 'Flashy · Creative · Rigid · Offense. You build bold, memorable cases and aggressively push your narrative over your opponents.',
    traits: ['Polished', 'Bold', 'Memorable', 'Aggressive Narrative'],
    strengths: ['Compelling construction', 'Memorable delivery', 'Strong case design', 'Offensive flair'],
    advice: 'Your polished cases are impressive. Use your flair to not just build your world, but actively dismantle theirs.',
    icon: '🎭',
    color: '#D946EF',
    code: 'FCRO'
  },
  'strategist': {
    id: 'strategist',
    name: 'The Strategist',
    description: 'Flashy · Methodical · Adaptive · Offense. You balance structure with performance, attacking aggressively while keeping the audience engaged.',
    traits: ['Strategic', 'Engaging', 'Methodical', 'Adaptive'],
    strengths: ['Balanced structure', 'Smooth adaptations', 'Aggressive offense', 'Audience engagement'],
    advice: 'You have the best of both worlds. Use your strategic foundation to make bold moves with confidence.',
    icon: '🎯',
    color: '#3B82F6',
    code: 'FMAO'
  },
  'duelist': {
    id: 'duelist',
    name: 'The Duelist',
    description: 'Flashy · Methodical · Adaptive · Defense. You combine sharp rebuttals with a commanding presence to shield the most difficult arguments.',
    traits: ['Sharp', 'Commanding', 'Technical', 'Protective'],
    strengths: ['Sharp rebuttals', 'Commanding presence', 'Logical shielding', 'High-stakes handling'],
    advice: 'Your dueling skills are formidable. Use your presence to shield your case from the opponents\' best attacks.',
    icon: '⚔️',
    color: '#DC2626',
    code: 'FMAD'
  },
  'mercenary': {
    id: 'mercenary',
    name: 'The Mercenary',
    description: 'Flashy · Methodical · Rigid · Offense. A high-rhetoric "hitman" who treats the round like a checklist of targets to delete.',
    traits: ['Clinical', 'Rhetorical', 'Precise', 'Aggressive'],
    strengths: ['Target elimination', 'Systematic offense', 'Persuasive logic', 'Argument deletion'],
    advice: 'Your precision is devastating. Balance your "hit-list" with a narrative so the judge feels the impact of your kills.',
    icon: '🏹',
    color: '#B91C1C',
    code: 'FMRO'
  },
  'sentinel': {
    id: 'sentinel',
    name: 'The Sentinel',
    description: 'Flashy · Methodical · Rigid · Defense. You deliver a "gold-standard" case and use strong rhetoric to make your positions feel morally superior.',
    traits: ['Polished', 'Rhetorical', 'Moral', 'Rigid'],
    strengths: ['Gold-standard case', 'Strong rhetoric', 'Moral positioning', 'Polished delivery'],
    advice: 'Your rhetorical power is undeniable. Ensure your logical substance is as heavy as your moral weight.',
    icon: '👑',
    color: '#EAB308',
    code: 'FMRD'
  },

  // --- TECHNICAL GROUP ---
  'disruptor': {
    id: 'disruptor',
    name: 'The Disruptor',
    description: 'Technical · Creative · Adaptive · Offense. You find the "weird" angle that undermines the opponent\'s entire premise.',
    traits: ['Unconventional', 'Undermining', 'Technical', 'Adaptive'],
    strengths: ['Premise undermining', 'Unconventional angles', 'Redirection', 'Technical disruption'],
    advice: 'Your weird angles are powerful. Explain them clearly so judges see the brilliance, not just the complexity.',
    icon: '💥',
    color: '#A855F7',
    code: 'TCAO'
  },
  'innovator': {
    id: 'innovator',
    name: 'The Innovator',
    description: 'Technical · Creative · Adaptive · Defense. You find unconventional angles and integrate them seamlessly to keep your case safe.',
    traits: ['Technical', 'Creative', 'Seamless', 'Protective'],
    strengths: ['Clever argument angles', 'Seamless integration', 'Adaptive defense', 'Nuanced logic'],
    advice: 'Your technical creativity is a great shield. Don\'t let the novelty of your defense distract from the main clash.',
    icon: '💡',
    color: '#06B6D4',
    code: 'TCAD'
  },
  'hunter': {
    id: 'hunter',
    name: 'The Hunter',
    description: 'Technical · Creative · Rigid · Offense. You attack with novel logic while sticking to a set path of destruction.',
    traits: ['Novel', 'Technical', 'Rigid Offense', 'Incisive'],
    strengths: ['Unique attacks', 'Logical persistence', 'Deep analysis', 'Predatory logic'],
    advice: 'You are great at finding the gap. Just remember to check if the opponent has moved before you strike.',
    icon: '🦅',
    color: '#7C3AED',
    code: 'TCRO'
  },
  'architect': {
    id: 'architect',
    name: 'The Architect',
    description: 'Technical · Creative · Rigid · Defense. You design elegant arguments and complex analysis that is immune to offhand rebuttal.',
    traits: ['Elegant', 'Novel', 'Technical', 'Structural'],
    strengths: ['Elegant design', 'Novel approaches', 'Complex analysis', 'Airtight construction'],
    advice: 'Your designs are masterful. Ensure they aren\'t so complex that the judge loses the "why" behind the "how".',
    icon: '🏗️',
    color: '#10B981',
    code: 'TCRD'
  },
  'analyst': {
    id: 'analyst',
    name: 'The Analyst',
    description: 'Technical · Methodical · Adaptive · Offense. You track clashes carefully and restructure logic with lethal precision.',
    traits: ['Analytical', 'Methodical', 'Precise', 'Adaptive'],
    strengths: ['Clash tracking', 'Efficient restructuring', 'Logical adaptation', 'Lethal precision'],
    advice: 'Your analytical mind is a weapon. Use it to dominate clash rounds and surgically remove the opponent\'s case.',
    icon: '🔬',
    color: '#0891B2',
    code: 'TMAO'
  },
  'guardian': {
    id: 'guardian',
    name: 'The Guardian',
    description: 'Technical · Methodical · Adaptive · Defense. You adapt logic mid-round to keep the home case safe from evolving attacks.',
    traits: ['Protective', 'Logical', 'Methodical', 'Adaptive'],
    strengths: ['Logical shielding', 'Real-time defense', 'Burden shifting', 'Case maintenance'],
    advice: 'Your defensive shields are impressive. Balance them with offensive pressure so you aren\'t just reacting.',
    icon: '🛡️',
    color: '#059669',
    code: 'TMAD'
  },
  'assassin': {
    id: 'assassin',
    name: 'The Assassin',
    description: 'Technical · Methodical · Rigid · Offense. A systems-based debater who hunts for logical gaps with cold, mechanical efficiency.',
    traits: ['Clinical', 'Systematic', 'Precise', 'Cold'],
    strengths: ['Gap detection', 'Systematic approach', 'Cold logic', 'Efficiency'],
    advice: 'Your precision is devastating. Remember to make your logic "human" enough for the judge to want to vote for it.',
    icon: '🗡️',
    color: '#475569',
    code: 'TMRO'
  },
  'fortress': {
    id: 'fortress',
    name: 'The Fortress',
    description: 'Technical · Methodical · Rigid · Defense. You win by building an impenetrable "wall" of logic that is impossible to break.',
    traits: ['Impenetrable', 'Logical', 'Systematic', 'Bulletproof'],
    strengths: ['Airtight logic', 'No gaps', 'Repeatable systems', 'Consistency'],
    advice: 'Your fortress is strong. Consider adding some "counter-attacks" so you don\'t win by default.',
    icon: '🏰',
    color: '#1E293B',
    code: 'TMRD'
  }
};

// Scoring Algorithm
export function calculatePersonality(answers) {
  const dimensionScores = { strategy: 0, matter: 0, method: 0, manner: 0 };
  
  questions.forEach(question => {
    const answer = answers[question.id];
    if (answer === undefined) return;
    
    // Always use the explicit score from the selected option
    const selectedOption = question.options.find(opt => opt.value === (question.type === 'likert' ? Number(answer) : answer));
    
    if (selectedOption && selectedOption.scores) {
      Object.entries(selectedOption.scores).forEach(([dim, score]) => {
        dimensionScores[dim] += score;
      });
    }
  });
  
  // Normalize for display (0-10 scale)
  // Since total raw scores per dimension can now be high (e.g., +/- 500), 
  // map the range to 0-10 where 5 is neutral.
  const normalizedScores = {};
  Object.entries(dimensionScores).forEach(([dimension, score]) => {
    normalizedScores[dimension] = Math.max(0, Math.min(10, (score / 100) + 5));
  });
  
  const personalityId = determinePersonalityType(dimensionScores);
  
  return {
    personalityType: personalityTypes[personalityId],
    dimensionScores: normalizedScores,
    rawScores: dimensionScores
  };
}

function determinePersonalityType(scores) {
  // Determine traits based on positive or negative totals
  const isFlashy = scores.manner >= 0;    // Flashy (positive) vs Technical (negative) 
  const isCreative = scores.matter >= 0;  // Creative (positive) vs Methodical (negative) 
  const isAdaptive = scores.method >= 0;  // Adaptive (positive) vs Rigid (negative) 
  const isOffense = scores.strategy >= 0; // Offense (positive) vs Defense (negative) 

  // Construct the 4-letter code (e.g., "FCAO")
  const code = [
    isFlashy ? 'F' : 'T',
    isCreative ? 'C' : 'M',
    isAdaptive ? 'A' : 'R',
    isOffense ? 'O' : 'D'
  ].join('');

  // Find the archetype that matches this unique code
  const result = Object.values(personalityTypes).find(type => type.code === code);
  
  return result ? result.id : 'fortress'; // Fallback
}

// Get dimension names for display
export function getDimensionLabel(dimension) {
  const labels = {
    [DIMENSIONS.STRATEGY]: 'Strategy',
    [DIMENSIONS.MATTER]: 'Content Generation',
    [DIMENSIONS.METHOD]: 'Structure',
    [DIMENSIONS.MANNER]: 'Speaking Style'
  };
  return labels[dimension] || dimension;
}

// Strategy - Offense vs Defense
// Method - adaptive vs rigid
// Matter - creative vs methodical
// Manner  - Flashy vs technical

// Get dimension descriptions
export function getDimensionDescription(dimension, score) {
  const descriptions = {
    strategy: { low: 'Defensive', mid: 'Balanced', high: 'Offensive' },
    matter: { low: 'Methodical', mid: 'Balanced', high: 'Creative' },
    method: { low: 'Rigid', mid: 'Balanced', high: 'Adaptive' },
    manner: { low: 'Technical', mid: 'Balanced', high: 'Flashy' }
  };
  
  // Use 5 as the neutral point because of the new normalization
  const level = score < 4.5 ? 'low' : score > 5.5 ? 'high' : 'mid';
  return descriptions[dimension]?.[level] || '';
}
