const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getCountyFromCoords(lat: number, lon: number): Promise<string> {
  try {
    await delay(1100); 

    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`, {
        headers: {
            'User-Agent': 'InstantWellness_App_v1.0 (contact_your_email@domain.com)' 
        }
    });

    if (response.status === 429) {
        console.warn('Nominatim: Забагато запитів (Rate Limit). Використовуємо дефолт.');
        return 'New York';
    }

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    const countyRaw = data.address?.county || data.address?.borough || 'New York';
    const county = countyRaw.replace(/\s*County\s*/gi, '').trim();
    
    return county;

  } catch (error) {
    if (error instanceof Error) {
        console.error('Деталі помилки геокодування:', error.message);
    }
    return 'New York'; 
  }
}