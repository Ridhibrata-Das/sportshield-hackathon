const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchAnalytics(orgId?: string) {
  const url = orgId ? `${API_BASE_URL}/analytics?org_id=${orgId}` : `${API_BASE_URL}/analytics`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return res.json();
}

export async function fetchViolations(orgId?: string) {
  const url = orgId ? `${API_BASE_URL}/violations?org_id=${orgId}` : `${API_BASE_URL}/violations`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch violations');
  return res.json();
}

export async function fetchAssets(orgId?: string) {
  const url = orgId ? `${API_BASE_URL}/assets?org_id=${orgId}` : `${API_BASE_URL}/assets`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch assets');
  return res.json();
}

export async function registerAsset(formData: FormData) {
  const res = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Failed to register asset');
  return res.json();
}

export async function scanForViolations(assetId: string) {
  const res = await fetch(`${API_BASE_URL}/scan/${assetId}`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to start scan');
  return res.json();
}

export async function resolveViolation(violationId: string) {
  const res = await fetch(`${API_BASE_URL}/violations/${violationId}/resolve`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Failed to resolve violation');
  return res.json();
}

export async function getDMCANotice(violationId: string) {
  const res = await fetch(`${API_BASE_URL}/dmca/${violationId}`);
  if (!res.ok) throw new Error('Failed to generate DMCA notice');
  return res.text();
}

export async function probeUrl(targetUrl: string) {
  const formData = new FormData();
  formData.append('url', targetUrl);
  
  const res = await fetch(`${API_BASE_URL}/probe`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Failed to probe URL');
  return res.json();
}
