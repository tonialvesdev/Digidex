const API_BASE_URL = 'https://digi-api.com/api/v1';

async function request(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error('Não foi possível conectar ao banco de dados digital.');
  }

  return response.json();
}

export async function getDigimonPage({ page = 0, pageSize = 20, name = '' }) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  if (name.trim()) {
    params.set('name', name.trim());
  }

  return request(`/digimon?${params.toString()}`);
}

export async function getDigimonDetails(nameOrId) {
  return request(`/digimon/${encodeURIComponent(nameOrId)}`);
}
