# Quiz Feature - Architecture & Implementation Plan

## Overview
A standalone personality quiz feature that can be accessed independently or integrated with the debater/judge wrapped experience. Results can be saved when user credentials are available.

---

## File Structure

```
src/quiz/
├── QUIZ_PLAN.md              # This file - architecture documentation
├── QuizContainer.jsx         # Main container - handles routing logic
├── QuizContext.jsx           # State management for quiz flow
├── quizData.js              # Question data, personality types, scoring
├── components/
│   ├── QuizLanding.jsx      # Quiz introduction/start screen
│   ├── QuestionScreen.jsx   # Individual question display
│   ├── QuizResults.jsx      # Final personality result display
│   ├── SaveResultsPrompt.jsx # Email/code collection for saving
│   └── QuizProgress.jsx     # Progress indicator component
└── index.js                 # Export barrel file
```

---

## State Management Architecture

### Quiz Flow States
```javascript
{
  // Quiz progress
  currentQuestionIndex: 0,
  totalQuestions: 10,
  answers: {},  // { questionId: answerValue }
  
  // User context (passed from App.jsx)
  email: null,
  userType: null,  // 'debater' | 'judge' | null
  existingQuizData: null,  // Pre-existing quiz results if any
  
  // Quiz completion
  isComplete: false,
  personalityResult: null,
  
  // UI states
  showSavePrompt: false,
  isSaving: false
}
```

---

## Component Responsibilities

### 1. **QuizContainer.jsx** (Main Router)
**Purpose:** Orchestrates quiz flow and handles integration logic

**Responsibilities:**
- Check for existing quiz data on mount
- Route between quiz screens based on state
- Handle save logic (with or without credentials)
- Manage transitions to/from wrapped slideshow

**Key Props from App.jsx:**
```javascript
{
  email: string | null,
  userType: 'debater' | 'judge' | null,
  wrappedData: object | null,  // Contains existingQuizData if available
  onReturnToWrapped: () => void,
  onReturnToHome: () => void
}
```

**Routing Logic:**
```
IF existingQuizData exists AND not forceRetake:
  → Show QuizResults (with retake option)
ELSE:
  → Show QuizLanding
    → QuestionScreen (loop through questions)
    → QuizResults
      IF no email/userType:
        → Show SaveResultsPrompt
```

---

### 2. **QuizContext.jsx** (State Provider)
**Purpose:** Centralized state management for quiz flow

**Provides:**
```javascript
{
  // State
  currentQuestion: object,
  currentIndex: number,
  answers: object,
  result: object | null,
  
  // Actions
  answerQuestion: (questionId, value) => void,
  nextQuestion: () => void,
  previousQuestion: () => void,
  calculateResult: () => PersonalityType,
  resetQuiz: () => void,
  
  // Utilities
  isFirstQuestion: boolean,
  isLastQuestion: boolean,
  progress: number  // 0-100
}
```

---

### 3. **quizData.js** (Data & Logic)
**Structure:**

```javascript
// Question Types
const QUESTION_TYPES = {
  MCQ: 'mcq',           // Multiple choice
  LIKERT: 'likert'      // 5-point scale
};

// Personality Dimensions (example)
const DIMENSIONS = {
  STRATEGY: 'strategy',      // Strategic vs Spontaneous
  COMMUNICATION: 'communication',  // Analytical vs Expressive
  PREPARATION: 'preparation',      // Thorough vs Adaptive
  STYLE: 'style'              // Aggressive vs Collaborative
};

// Sample Questions
const questions = [
  {
    id: 'q1',
    type: 'likert',
    dimension: 'STRATEGY',
    text: 'I prefer to plan every argument before the debate starts',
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
    type: 'mcq',
    dimension: 'COMMUNICATION',
    text: 'When making an argument, I focus most on:',
    options: [
      { value: 'data', label: 'Facts and statistics', score: { analytical: 3 } },
      { value: 'emotion', label: 'Emotional appeals', score: { expressive: 3 } },
      { value: 'logic', label: 'Logical reasoning', score: { analytical: 2 } },
      { value: 'stories', label: 'Stories and examples', score: { expressive: 2 } }
    ]
  }
  // ... more questions
];

// Personality Types (8-12 types based on dimension combinations)
const personalityTypes = {
  'strategic-analyst': {
    name: 'The Strategic Analyst',
    description: 'You approach debates with meticulous planning...',
    traits: ['Methodical', 'Data-driven', 'Prepared'],
    advice: 'Try to stay flexible when opponents surprise you...',
    icon: '🎯'
  },
  // ... more types
};

// Scoring Algorithm
function calculatePersonality(answers) {
  // Score each dimension
  // Map to personality type
  // Return result with breakdown
}
```

---

### 4. **QuizLanding.jsx**
**Purpose:** Introduction screen

**Content:**
- Catchy title: "Discover Your Debate Personality"
- Brief description
- "Start Quiz" button
- Time estimate: "Takes ~2 minutes"

---

### 5. **QuestionScreen.jsx**
**Purpose:** Display individual questions with answer selection

**Features:**
- Question text (large, readable)
- Answer options (styled based on type)
  - MCQ: Cards/buttons
  - Likert: Horizontal scale with labels
- Navigation:
  - Back button (if not first question)
  - Next button (after answer selected)
  - Skip option (maybe?)
- Progress indicator at top

**Responsive Design:**
- Mobile: Vertical stack
- Desktop: Centered, max-width container

---

### 6. **QuizResults.jsx**
**Purpose:** Display personality type results

**Content:**
- Personality type name + icon
- Description paragraph
- Trait badges/tags
- Dimension breakdown (visual chart)
- Advice/tips section
- Action buttons:
  - "Retake Quiz"
  - "Return to Wrapped" (if came from wrapped)
  - "Back to Home"

**Share Feature (Future):**
- Share personality type on social media
- Download results card

---

### 7. **SaveResultsPrompt.jsx**
**Purpose:** Collect email/code after quiz completion (when not already provided)

**Content:**
- "Want to save your results?"
- Email input (for debaters) OR Judge code input
- Auto-detect which to show (or toggle)
- "Save Results" button
- "Skip" / "Not now" option
- Error handling for invalid email/code

**Flow:**
1. Show prompt after quiz completion
2. On successful save → Show success message
3. On skip → Just show results (no save)

---

### 8. **QuizProgress.jsx**
**Purpose:** Visual progress indicator

**Style:**
- Progress bar or step indicator
- Current question number / Total questions
- Minimal, non-distracting

---

## Integration with App.jsx

### State Changes Required

Add to App.jsx state:
```javascript
const [quizMode, setQuizMode] = useState(false);
const [quizData, setQuizData] = useState(null);
```

### View Modes
Current: `"home" | "email" | "slideshow"`
Add: `"quiz"`

### Quiz Button Locations

1. **LandingHome component:**
   - Add "Take Quiz" button alongside "I'm a Debater" / "I'm a Judge"
   - Clicking sets `viewMode: "quiz"` without setting userType

2. **ClosingSlide component (Debaters):**
   - Add "Take Personality Quiz" button
   - Passes current email + wrappedData to quiz

3. **Last Judge Slide:**
   - Same as above but for judges

### Quiz Access Flow

```
From Landing Page:
  → Quiz (no email/userType)
  → Complete quiz
  → Prompt for email/code to save

From Wrapped Slideshow:
  → Quiz (with email/userType)
  → Check for existing quiz data
    IF exists: Show results with retake option
    ELSE: Show quiz
  → Auto-save on completion
  → Return to slideshow
```

---

## API Integration

### Add to `api.js`:

```javascript
/**
 * Save quiz results for a user
 * POST /api/v1/quiz/results
 * Body: { email, userType, answers, personalityType }
 */
export async function saveQuizResults(email, userType, quizData) {
  const domain = import.meta.env.VITE_API_DOMAIN;
  
  if (!domain) {
    throw new Error("Configuration error: API domain missing");
  }
  
  // TODO: Update endpoint when backend is ready
  const endpoint = userType === 'judge' 
    ? `/api/v1/judges/${email}/quiz`
    : `/api/v1/debaters/${email}/quiz`;
  
  const response = await fetch(`${domain}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(quizData)
  });
  
  if (!response.ok) {
    throw new Error(`Failed to save quiz results: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch quiz results (already exists in wrappedData)
 * Check wrappedData.quizResults or similar field
 */
```

### Data Shape for Backend

**Sending to backend:**
```javascript
{
  email: "user@example.com",
  userType: "debater",
  completedAt: "2025-12-27T10:30:00Z",
  answers: {
    q1: 4,
    q2: "data",
    q3: 2,
    // ...
  },
  personalityType: {
    id: "strategic-analyst",
    name: "The Strategic Analyst",
    dimensions: {
      strategy: 8,
      communication: 6,
      preparation: 9,
      style: 5
    }
  }
}
```

**Receiving from backend:**
```javascript
wrappedData: {
  userName: "...",
  slides: [...],
  quizResults: {
    personalityType: {...},
    completedAt: "...",
    // Don't need to return answers for privacy
  } | null
}
```

---

## User Flows (Detailed)

### Flow 1: Quiz from Landing Page (No Auth)
```
1. Land on site
2. Click "Take Quiz" button
3. → QuizLanding
4. → QuestionScreen (10 questions)
5. → QuizResults calculated
6. → SaveResultsPrompt appears
   a. User enters email → Save → Success message
   b. User clicks "Skip" → Just show results
7. "Back to Home" button
```

### Flow 2: Quiz from Wrapped (With Auth, No Previous Quiz)
```
1. Complete wrapped slideshow
2. Last slide shows "Take Quiz" button
3. Click quiz button
4. Check: No existing quiz data
5. → QuizLanding (show "Your results will be saved")
6. → QuestionScreen (10 questions)
7. → Auto-save quiz results
8. → QuizResults
9. Button: "Return to Wrapped" + "Retake Quiz"
```

### Flow 3: Quiz from Wrapped (With Auth, Has Previous Quiz)
```
1. Click "Take Quiz" from wrapped
2. Check: Quiz data exists
3. → DIRECTLY to QuizResults (show saved results)
4. Buttons:
   - "Retake Quiz" → Restart quiz flow
   - "Return to Wrapped"
```

### Flow 4: Retake Quiz
```
1. From QuizResults, click "Retake Quiz"
2. Confirm: "This will replace your saved results. Continue?"
3. → QuizLanding
4. → (Normal quiz flow)
5. → Auto-save (overwrite previous)
```

---

## Styling Considerations

### Quiz Theme
- Use similar gradient backgrounds as wrapped slideshow
- Card-based UI for questions
- Smooth transitions between questions
- Mobile-first responsive design

### Color Scheme
- Primary: Match existing app colors
- Answer selection: Highlight on hover/select
- Progress bar: Subtle, non-intrusive
- Results: Vibrant, celebratory feel

### Animations
- Slide transitions between questions
- Progress bar fill animation
- Results reveal with slight delay/animation
- Confetti or celebration effect on completion

---

## Error Handling

1. **API Errors:**
   - Save fails → Show error, allow retry
   - Show results anyway (don't block user)

2. **Incomplete Quiz:**
   - User navigates away → Save progress? (v2 feature)
   - For now: Warn before exit

3. **Invalid Email/Code:**
   - Validate before save attempt
   - Show inline error messages

---

## Future Enhancements (V2)

- [ ] Save partial progress (resume later)
- [ ] Compare results with friends
- [ ] Share results card on social media
- [ ] More detailed personality breakdown
- [ ] Recommendations based on personality type
- [ ] Filter/sort wrapped data by personality type (admin)
- [ ] Quiz analytics dashboard

---

## Testing Checklist

- [ ] Quiz accessible from landing page (no auth)
- [ ] Quiz accessible from last slide (with auth)
- [ ] Existing results load correctly
- [ ] Answer selection works (MCQ + Likert)
- [ ] Navigation (back/next) works correctly
- [ ] Progress indicator updates
- [ ] Personality calculation accurate
- [ ] Save results works (with auth)
- [ ] Save prompt appears (without auth)
- [ ] Error handling for failed saves
- [ ] Retake quiz flow works
- [ ] Return to wrapped/home works
- [ ] Mobile responsive design
- [ ] Keyboard navigation support

---

## Implementation Priority

1. **Phase 1 - Core Structure** ✓
   - File structure
   - QuizContext + state management
   - quizData.js with placeholder questions
   
2. **Phase 2 - Basic Flow**
   - QuizContainer routing logic
   - QuizLanding component
   - QuestionScreen component
   - QuizResults component

3. **Phase 3 - Integration**
   - Add to App.jsx
   - Button in LandingHome
   - Button in closing slides
   - API methods

4. **Phase 4 - Save Logic**
   - SaveResultsPrompt
   - Check existing results
   - Handle save with/without auth

5. **Phase 5 - Polish**
   - Styling
   - Animations
   - Error handling
   - Testing

---

## Questions for Backend Team

1. What's the exact POST endpoint structure for saving quiz results?
2. Where in the debater/judge GET response will quiz data be nested?
3. Should we store raw answers or just the personality type?
4. Any rate limiting on quiz submissions?
5. Can users retake the quiz unlimited times?

---

## Notes

- Keep quiz questions light and fun
- ~10 questions max (2-3 minutes)
- Avoid making it feel like a "test"
- Results should be encouraging/positive
- Consider debate-specific personality types
- Make personality types shareable/memorable
