export async function fetchWrappedDataForEmail(email) {
  // 1. Get the domain from your .env file
  const domain = import.meta.env.VITE_API_DOMAIN;

  // 2. Validate environment variable
  if (!domain) {
    console.error("Missing VITE_API_DOMAIN in .env file");
    throw new Error("Configuration error: API domain missing");
  }

  // 3. Make the actual network request
  const response = await fetch(`${domain}/api/v1/debaters/by-email/${encodeURIComponent(email)}`);

  // 4. Handle HTTP errors (like 404 or 500)
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchWrappedDataForJudge(judgeCode) {
  const domain = import.meta.env.VITE_API_DOMAIN;

  if (!domain) {
    console.error("Missing VITE_API_DOMAIN in .env file");
    throw new Error("Configuration error: API domain missing");
  }

  const response = await fetch(`${domain}/api/v1/judges/code/${encodeURIComponent(judgeCode)}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Save quiz results for a user
 * @param {string} identifier - Email or judge code
 * @param {string} userType - 'debater' or 'judge'
 * @param {object} quizData - Quiz results data
 */
export async function saveQuizResults(identifier, userType, quizData) {
  const domain = import.meta.env.VITE_API_DOMAIN;

  if (!domain) {
    console.error("Missing VITE_API_DOMAIN in .env file");
    throw new Error("Configuration error: API domain missing");
  }

  const endpoint = userType === 'judge'
    ? `/api/v1/judges/personality/${encodeURIComponent(identifier)}`
    : `/api/v1/debaters/personality/${encodeURIComponent(identifier)}`;

  const requestBody = {
    attitude: quizData.dimensionScores.attitude,
    manner: quizData.dimensionScores.manner,
    matter: quizData.dimensionScores.matter,
    method: quizData.dimensionScores.method,
    personality: quizData.personalityType?.code
  };

  const response = await fetch(`${domain}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    console.error('Response error:', response.status, response.statusText);
    
    // Parse error response to get detailed error message
    let errorMessage = `Failed to save quiz results: ${response.statusText}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch (e) {
      // If response isn't JSON, use statusText
      console.error('Error parsing error response JSON:', e);
    }
    
    // Create error object with status code for client-side handling
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

/**
 * Fetch debaters with the same personality type
 * @param {string} personalityCode - The personality code to search for
 */
export async function fetchDebatersByPersonality(personalityCode) {
  const domain = import.meta.env.VITE_API_DOMAIN;

  if (!domain) {
    console.error("Missing VITE_API_DOMAIN in .env file");
    throw new Error("Configuration error: API domain missing");
  }

  const response = await fetch(`${domain}/api/v1/debaters/personality/find/${encodeURIComponent(personalityCode)}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}