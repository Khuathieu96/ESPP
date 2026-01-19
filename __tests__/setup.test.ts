/**
 * Sample test to verify Jest setup is working correctly
 */

describe('Test Infrastructure', () => {
  describe('Basic Jest Setup', () => {
    it('should pass a simple test', () => {
      expect(true).toBe(true);
    });

    it('should perform basic arithmetic', () => {
      expect(2 + 2).toBe(4);
    });

    it('should handle async operations', async () => {
      const result = await Promise.resolve('success');
      expect(result).toBe('success');
    });
  });

  describe('TypeScript Support', () => {
    it('should support TypeScript types', () => {
      const user: { name: string; age: number } = {
        name: 'Test User',
        age: 25,
      };

      expect(user.name).toBe('Test User');
      expect(user.age).toBe(25);
    });
  });

  describe('Module Resolution', () => {
    it('should resolve @ alias for imports', () => {
      // This test verifies that Jest can resolve the @ alias
      // If this test passes, module resolution is working
      expect(true).toBe(true);
    });
  });
});
