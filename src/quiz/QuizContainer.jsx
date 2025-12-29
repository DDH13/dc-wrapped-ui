import React, { useState, useEffect } from 'react';
import { QuizProvider, useQuiz } from './QuizContext';
import { QuizLanding } from './components/QuizLanding';
import { QuestionScreen } from './components/QuestionScreen';
import { QuizResults } from './components/QuizResults';
import { SaveResultsPrompt } from './components/SaveResultsPrompt';
import { saveQuizResults } from '../api';
import './QuizContainer.css';

export function QuizContainer({ 
  email, 
  userType, 
  existingQuizData,
  onReturnToWrapped,
  onReturnToHome,
  onViewPersonalities
}) {
  const [quizState, setQuizState] = useState('check'); // 'check' | 'landing' | 'quiz' | 'results' | 'existing-results'
  const [showSavePrompt, setShowSavePrompt] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [forceRetake, setForceRetake] = useState(false);
  const [resultsSaved, setResultsSaved] = useState(false);

  const hasAuth = !!(email && userType);

  useEffect(() => {
    // Check if user has existing quiz data
    if (existingQuizData && !forceRetake) {
      setQuizState('existing-results');
    } else {
      setQuizState('landing');
    }
  }, [existingQuizData, forceRetake]);

  const handleStartQuiz = () => {
    setQuizState('quiz');
  };

  const handleRetake = () => {
    if (existingQuizData) {
      // Confirm retake if they have existing results
      if (window.confirm('This will replace your saved results. Continue?')) {
        setForceRetake(true);
        setQuizState('landing');
      }
    } else {
      setForceRetake(true);
      setQuizState('landing');
    }
  };

  const handleSaveResults = async (identifier, type) => {
    setIsSaving(true);
    setSaveError('');

    try {
      // Get quiz result from context
      const quizResult = window.__quizResult;
      
      await saveQuizResults(identifier, type, {
        personalityType: quizResult.personalityType,
        dimensionScores: quizResult.dimensionScores,
        rawScores: quizResult.rawScores,
        completedAt: new Date().toISOString()
      });

      setShowSavePrompt(false);
      setSaveSuccess(true);
      setResultsSaved(true);
      // Clear success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving quiz results:', err);
      
      // Handle 404 errors with user-friendly messages
      if (err.status === 404) {
        const userLabel = type === 'judge' ? 'Judge' : 'Debater';
        const userIdentifier = type === 'judge' ? 'judge code' : 'email';
        setSaveError(`We could not find a ${userLabel} with this ${userIdentifier}. Please check with the admin whether your ${userIdentifier} is registered.`);
      } else {
        setSaveError('Failed to save results. Please try again.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleSkipSave = () => {
    setShowSavePrompt(false);
  };

  if (quizState === 'check') {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  if (quizState === 'existing-results' && existingQuizData) {
    return (
      <ExistingResultsView 
        quizData={existingQuizData}
        onRetake={handleRetake}
        onReturn={hasAuth ? (onReturnToWrapped || onReturnToHome) : onReturnToHome}
        hasAuth={hasAuth}
      />
    );
  }

  return (
    <QuizProvider>
      <QuizContent 
        quizState={quizState}
        setQuizState={setQuizState}
        hasAuth={hasAuth}
        email={email}
        userType={userType}
        onStartQuiz={handleStartQuiz}
        onRetake={handleRetake}
        onReturn={onReturnToWrapped || onReturnToHome}
        onReturnToHome={onReturnToHome}
        showSavePrompt={showSavePrompt}
        setShowSavePrompt={setShowSavePrompt}
        handleSaveResults={handleSaveResults}
        handleSkipSave={handleSkipSave}
        isSaving={isSaving}
        saveError={saveError}
        saveSuccess={saveSuccess}
        resultsSaved={resultsSaved}
        setResultsSaved={setResultsSaved}
        onViewPersonalities={onViewPersonalities}
      />
    </QuizProvider>
  );
}

function QuizContent({ 
  quizState, 
  setQuizState, 
  hasAuth, 
  email,
  userType,
  onStartQuiz, 
  onRetake, 
  onReturn,
  onReturnToHome,
  showSavePrompt,
  setShowSavePrompt,
  handleSaveResults,
  handleSkipSave,
  isSaving,
  saveError,
  saveSuccess,
  resultsSaved,
  setResultsSaved,
  onViewPersonalities
}) {
  const { isComplete, result, resetQuiz } = useQuiz();

  useEffect(() => {
    if (isComplete && result) {
      // Store result temporarily for saving
      window.__quizResult = result;
      
      setQuizState('results');
      
      // If user doesn't have auth, show save prompt after a brief delay
      if (!hasAuth) {
        setTimeout(() => {
          setShowSavePrompt(true);
        }, 1000);
      } else {
        // Auto-save if user has auth
        handleSaveResults(email, userType);
        setResultsSaved(true);
      }
    }
  }, [isComplete, result, hasAuth, email, userType]);

  if (quizState === 'landing') {
    return <QuizLanding onStart={() => {
      resetQuiz();
      onStartQuiz();
    }} hasAuth={hasAuth} />;
  }

  if (quizState === 'quiz') {
    return <QuestionScreen onReturnToHome={onReturnToHome} />;
  }

  if (quizState === 'results') {
    return (
      <>
        {saveSuccess && (
          <div className="save-success-notification">
            <div className="notification-content">
              <span className="notification-icon">✓</span>
              <span className="notification-text">Quiz results saved successfully!</span>
            </div>
          </div>
        )}
        <QuizResults 
          onRetake={onRetake}
          onReturn={onReturn}
          onSavePrompt={() => setShowSavePrompt(true)}
          hasAuth={hasAuth}
          resultsSaved={resultsSaved || hasAuth}
          onViewPersonalities={onViewPersonalities}
        />
        {showSavePrompt && (
          <SaveResultsPrompt 
            onSave={handleSaveResults}
            onSkip={handleSkipSave}
            isLoading={isSaving}
            error={saveError}
          />
        )}
      </>
    );
  }

  return null;
}

function ExistingResultsView({ quizData, onRetake, onReturn, hasAuth }) {
  return (
    <div className="quiz-results">
      <div className="results-card">
        <div className="results-header">
          <div className="results-icon">{quizData.personalityType.icon}</div>
          <h1 className="results-title">{quizData.personalityType.name}</h1>
          <p className="results-description">{quizData.personalityType.description}</p>
        </div>

        <div className="results-saved-badge">
          <span>✓ Previously Saved Results</span>
        </div>

        <div className="results-actions">
          <button className="results-button secondary" onClick={onRetake}>
            Retake Quiz
          </button>
          {onReturn && (
            <button className="results-button primary" onClick={onReturn}>
              {hasAuth ? 'Return to Wrapped' : 'Back to Home'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
