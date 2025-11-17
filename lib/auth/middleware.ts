import { NextResponse } from 'next/server';
import { getSession } from './jwt';

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    return {
      error: 'Unauthorized',
      status: 401,
    };
  }

  return { user: session };
}

export async function requireAdmin() {
  const session = await getSession();

  if (!session) {
    return {
      error: 'Unauthorized',
      status: 401,
    };
  }

  if (session.role !== 'admin') {
    return {
      error: 'Forbidden - Admin access required',
      status: 403,
    };
  }

  return { user: session };
}
