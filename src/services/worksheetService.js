async function postWorksheet(url, body) {
  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  } catch {
    throw new Error('Server non raggiungibile: controlla la connessione e riprova.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Si è verificato un errore. Riprova.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export function createWorksheet({ grade, topics }) {
  return postWorksheet('/api/worksheets', { grade, topics });
}

export function createChallenge() {
  return postWorksheet('/api/worksheets/challenge', {});
}

export async function checkWorksheet(worksheetId, answers) {
  const data = await postWorksheet(`/api/worksheets/${encodeURIComponent(worksheetId)}/check`, { answers });
  return data.results;
}
