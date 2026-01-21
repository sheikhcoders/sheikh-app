// Placeholder for database client
export async function getDatabase() {
  return {
    user: {
      findUnique: async ({ where }: { where: { id: string } }) => {
        return { id: where.id, name: 'John Doe', email: 'john@example.com' };
      }
    }
  };
}
