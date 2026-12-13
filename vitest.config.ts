import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		coverage: {
			provider: 'v8',
			reporter: ['text', 'lcov'],
			include: ['src/lib/**/*.{ts,tsx}'],
			exclude: ['src/lib/**/*.d.ts', 'src/lib/**/*.test.{ts,tsx}']
		},
		reporters: ['default', 'junit'],
		outputFile: './coverage/test-report.junit.xml'
	}
});
