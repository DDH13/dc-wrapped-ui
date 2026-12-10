// Wrapped data comes from debate-tracker-v2 (GET /api/v1/wrapped/{debater|judge}?email=).
// The personality quiz still saves to the 2025 API, under its own env var; without it the
// quiz keeps results on this device only.

export class NotFoundError extends Error {}
export class NetworkError extends Error {}
export class RateLimitError extends Error {}

const apiDomain = () => import.meta.env.VITE_API_DOMAIN;
const quizDomain = () => import.meta.env.VITE_QUIZ_API_DOMAIN;

export const quizSavingEnabled = Boolean(import.meta.env.VITE_QUIZ_API_DOMAIN);

/** role: 'debater' | 'judge'. Throws NotFoundError, RateLimitError or NetworkError. */
export async function fetchWrapped(role, email) {
  const domain = apiDomain();
  if (!domain) throw new NetworkError('VITE_API_DOMAIN is not set');
  let response;
  try {
    response = await fetch(`${domain}/api/v1/wrapped/${role}?email=${encodeURIComponent(email)}`);
  } catch (err) {
    throw new NetworkError(err.message);
  }
  if (response.status === 404) throw new NotFoundError('No Wrapped for that email');
  if (response.status === 429) throw new RateLimitError('Too many lookups');
  if (!response.ok) throw new NetworkError(`API error ${response.status}`);
  return response.json();
}

/**
 * Save quiz results for a user
 * @param {string} identifier - Email
 * @param {string} userType - 'debater' or 'judge'
 * @param {object} quizData - Quiz results data
 */
export async function saveQuizResults(identifier, userType, quizData) {
  const domain = quizDomain();
  if (!domain) throw new Error('Saving quiz results is not available right now.');

  const endpoint = userType === 'judge'
    ? `/api/v1/judges/personality/${encodeURIComponent(identifier)}`
    : `/api/v1/debaters/personality/${encodeURIComponent(identifier)}`;

  const response = await fetch(`${domain}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      attitude: quizData.dimensionScores.attitude,
      manner: quizData.dimensionScores.manner,
      matter: quizData.dimensionScores.matter,
      method: quizData.dimensionScores.method,
      personality: quizData.personalityType?.code,
    }),
  });

  if (!response.ok) {
    let errorMessage = `Failed to save quiz results: ${response.statusText}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      // not JSON: keep the status text
    }
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

/** Debaters with the same personality type (2025 API). Empty when quiz saving is off. */
export async function fetchDebatersByPersonality(personalityCode) {
  const domain = quizDomain();
  if (!domain) return [];
  const response = await fetch(`${domain}/api/v1/debaters/personality/find/${encodeURIComponent(personalityCode)}`);
  if (!response.ok) throw new Error(`API error: ${response.statusText}`);
  return response.json();
}
