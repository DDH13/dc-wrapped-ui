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