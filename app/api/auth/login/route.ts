import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simple hardcoded check for demo purposes (or use DB)
    if (email === 'admin@letrum.com' && password === 'admin123') {
      const response = NextResponse.json({ success: true });
      
      // Set cookie on the response object
      response.cookies.set('admin_token', 'secure-token-value', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
      
      return response;
    }

    return NextResponse.json({ success: false }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
