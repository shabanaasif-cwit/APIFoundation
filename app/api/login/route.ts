import { NextResponse } from 'next/server';
import { db } from '@/app/lib/db'; // Removed curly braces for default export
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Account not found. Please sign up first." }, 
        { status: 401 }
      );
    }

    // Fix: Type casting or ensuring field existence
    // @ts-ignore (Temporary fix if your schema isn't showing the password field yet)
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({ message: "Login successful" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}