import axios from 'axios';

// Where the Flask backend lives. Set BACKEND_URL in the frontend's Vercel
// project (Settings -> Environment Variables) to the backend's deployment URL.
// Locally it falls back to the Flask dev server on port 8000.
// NEXT_PUBLIC_BACKEND_URL is still read so an existing Vercel setting keeps working.
const baseURL = (
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'http://localhost:8000'
).replace(/\/+$/, '');

// The scraper reads several pages live and takes ~10s.
export const maxDuration = 60;

export async function GET() {
  try {
    // Trailing slash matches the Flask route, which avoids a redirect hop.
    const response = await axios.get(`${baseURL}/api/scholarships/`, { timeout: 55000 });
    return Response.json(response.data);
  } catch (error) {
    console.error(`Scholarships: backend at ${baseURL} failed:`, error.message);
    return Response.json(
      { error: 'Failed to fetch data from backend' },
      { status: 502 }
    );
  }
}
