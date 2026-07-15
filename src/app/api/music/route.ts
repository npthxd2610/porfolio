import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const MUSIC_DIR = path.join(process.cwd(), 'public', 'music');

// Ensure the directory exists
if (!fs.existsSync(MUSIC_DIR)) {
  fs.mkdirSync(MUSIC_DIR, { recursive: true });
}

// GET route removed as frontend now reads from config.json

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!file.type.startsWith('audio/') && !file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Invalid file type. Only audio or image files are allowed.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Sanitize filename
    const safeFilename = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    const filePath = path.join(MUSIC_DIR, safeFilename);

    // Save the file
    fs.writeFileSync(filePath, buffer);

    const isAudio = file.type.startsWith('audio/');
    
    return NextResponse.json({ 
      success: true, 
      isAudio,
      url: `/music/${safeFilename}`,
      track: isAudio ? {
        id: safeFilename,
        name: safeFilename.replace(/\.[^/.]+$/, ''),
        url: `/music/${safeFilename}`
      } : undefined
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}
