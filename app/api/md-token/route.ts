import { NextResponse } from 'next/server';
import createReadScalingToken from './createReadScalingToken';

export async function GET() {
  try {
    const { token, expire_at } = await createReadScalingToken(3600);
    return NextResponse.json({ mdToken: token, expire_at });
  } catch (error) {
    console.error('Failed to generate token', error);
    return NextResponse.json(
      { error: `Failed to generate token` },
      { status: 500 }
    );
  }
}
