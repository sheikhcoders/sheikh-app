// lib/env.ts - Secure environment variable access
class Environment {
  constructor() {
    // Only validate in production or when explicitly needed
    if (this.isProduction) {
      this.validateEnv();
    }
  }

  private validateEnv() {
    const required = ['DATABASE_URL', 'NEXTAUTH_SECRET'];
    const missing = required.filter(key => !process.env[key]);

    if (missing.length > 0) {
      throw new Error(`Missing environment variables: ${missing.join(', ')}`);
    }
  }

  get databaseUrl(): string {
    return this.getRequired('DATABASE_URL');
  }

  get isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }

  private getRequired(key: string): string {
    const value = process.env[key];
    if (!value) {
      // For development, we might not want to throw immediately if we're just setting up
      console.warn(`Environment variable ${key} is missing`);
      return '';
    }
    return value;
  }
}

export const env = new Environment();
