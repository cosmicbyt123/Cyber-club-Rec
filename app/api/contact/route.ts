import { NextResponse } from 'next/server';

const GOOGLE_SCRIPT_URL =
    process.env.GOOGLE_SCRIPT_URL ||
    'https://script.google.com/macros/s/AKfycbzCoskOUxYuDhZoTvYU0H7Wz5OOySrg-h2jMwiZaXjYE41TsBbX-AVUvqqmdTKKz6s/exec';

interface ContactRequestBody {
    name?: string;
    email?: string;
    department?: string;
    message?: string;
}

interface AppsScriptResponse {
    status?: string;
    message?: string;
}

export async function GET() {
    return NextResponse.json({
        status: 'online',
        message: 'Contact API route is operational',
    });
}

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as ContactRequestBody;
        const { name, email, department, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required fields.' },
                { status: 400 }
            );
        }

        // Forward payload to Google Apps Script Web App
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify({
                name,
                email,
                department: department || 'General',
                message,
            }),
        });

        if (!response.ok) {
            throw new Error(`Google Apps Script responded with HTTP ${response.status}`);
        }

        const data = (await response.json()) as AppsScriptResponse;

        if (data.status !== 'success') {
            return NextResponse.json(
                { error: data.message || 'Failed to record transmission.' },
                { status: 502 }
            );
        }

        return NextResponse.json({
            status: 'success',
            message: 'Transmission received successfully',
        });
    } catch (error: any) {
        console.error('Contact forwarding error:', error);
        return NextResponse.json(
            { error: error?.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
