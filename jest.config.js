const nextJest = require('next/jest')

const createJestConfig = nextJest({
	// Provide the path to your Next.js app to load next.config.js and .env files
	dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
	setupFilesAfterEnv: ['<rootDir>/__tests__/setup.ts'],
	setupFiles: ['<rootDir>/__tests__/polyfills.ts'],
	testEnvironment: 'jest-environment-jsdom',
	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/$1',
		'^msw/node$': '<rootDir>/node_modules/msw/node',
	},
	// Suppress console warnings for act() in tests
	silent: false,
	verbose: false,

	collectCoverageFrom: [
		'app/**/*.{js,jsx,ts,tsx}',
		'components/**/*.{js,jsx,ts,tsx}',
		'lib/**/*.{js,jsx,ts,tsx}',
		'!**/*.d.ts',
		'!**/node_modules/**',
	],
	coverageThreshold: {
		global: {
			branches: 80,
			functions: 80,
			lines: 80,
			statements: 80,
		},
	},
	testMatch: [
		'<rootDir>/**/__tests__/**/*.(test|spec).{js,jsx,ts,tsx}',
		'<rootDir>/**/*.(test|spec).{js,jsx,ts,tsx}',
	],
	testPathIgnorePatterns: [
		'<rootDir>/__tests__/setup.ts',
		'<rootDir>/__tests__/types.d.ts',
	],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig)
