import { generateOpenAPISpec } from '@/lib/openapi-generator';
import { NextResponse } from 'next/server';

export async function GET() {
  const spec = generateOpenAPISpec();
  return NextResponse.json(spec);
}
