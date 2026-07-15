import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'config.json');

export async function GET() {
  try {
    if (!fs.existsSync(CONFIG_PATH)) {
      return NextResponse.json({ error: 'Config file not found' }, { status: 404 });
    }
    const data = fs.readFileSync(CONFIG_PATH, 'utf-8');
    const config = JSON.parse(data);
    
    // Do not return the password to the frontend unauthenticated!
    // But since it's a personal site, we'll return it so the frontend can check it, 
    // or better, the frontend sends a password to authenticate POST.
    // For GET, we can exclude it.
    const { adminPassword: _adminPassword, ...safeConfig } = config;

    return NextResponse.json(safeConfig);
  } catch (error) {
    console.error('Error reading config:', error);
    return NextResponse.json({ error: 'Failed to read config' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { password, newConfig } = body;

    if (!fs.existsSync(CONFIG_PATH)) {
      return NextResponse.json({ error: 'Config file not found' }, { status: 404 });
    }

    const currentData = fs.readFileSync(CONFIG_PATH, 'utf-8');
    const currentConfig = JSON.parse(currentData);

    if (password !== currentConfig.adminPassword) {
      return NextResponse.json({ error: 'Unauthorized: Incorrect password' }, { status: 401 });
    }

    // Merge the new config while keeping the password
    const updatedConfig = {
      ...currentConfig,
      ...newConfig,
      adminPassword: currentConfig.adminPassword // Ensure password isn't accidentally overwritten
    };

    fs.writeFileSync(CONFIG_PATH, JSON.stringify(updatedConfig, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating config:', error);
    return NextResponse.json({ error: 'Failed to update config' }, { status: 500 });
  }
}
