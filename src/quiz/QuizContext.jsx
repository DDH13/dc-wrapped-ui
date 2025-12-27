import React, { createContext, useContext, useState, useCallback } from 'react';
import { questions, calculatePersonality } from './quizData';

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const answerQuestion = useCallback((questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (isLastQuestion) {
      // Calculate result and mark as complete
      const calculatedResult = calculatePersonality(answers);
      setResult(calculatedResult);
      setIsComplete(true);
    } else {
      setCurrentIndex(prev => Math.min(prev + 1, totalQuestions - 1));
    }
  }, [isLastQuestion, answers, totalQuestions]);

  const previousQuestion = useCallback(() => {
    if (!isFirstQuestion) {
      setCurrentIndex(prev => Math.max(prev - 1, 0));
    }
  }, [isFirstQuestion]);

  const resetQuiz = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setResult(null);
    setIsComplete(false);
  }, []);

  const getAnswer = useCallback((questionId) => {
    return answers[questionId];
  }, [answers]);

  const hasAnswered = useCallback((questionId) => {
    return answers[questionId] !== undefined;
  }, [answers]);

  const value = {
    // State
    currentQuestion,
    currentIndex,
    totalQuestions,
    answers,
    result,
    isComplete,
    progress,
    
    // Computed
    isFirstQuestion,
    isLastQuestion,
    
    // Actions
    answerQuestion,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    getAnswer,
    hasAnswered
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}
