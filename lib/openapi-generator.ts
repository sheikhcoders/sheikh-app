import { OpenAPIV3 } from 'openapi-types';

export const generateOpenAPISpec = (): OpenAPIV3.Document => ({
  openapi: '3.0.0',
  info: {
    title: 'Sheikh App API',
    version: '1.0.0',
    description: 'Next.js Application API',
  },
  servers: [{ url: 'http://localhost:3000/api' }],
  paths: {
    '/users/{id}': {
      get: {
        summary: 'Get user by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          '200': {
            description: 'User details',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/User',
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string' },
        },
      },
    },
  },
});
