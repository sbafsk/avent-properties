import { handlers } from './handlers';

// Setup MSW server for Node.js environment (tests)
let server: any;

try {
    // Try to import setupServer from msw/node
    const { setupServer } = require('msw/node');
    server = setupServer(...handlers);
} catch (error) {
    // Fallback: create a mock server for environments where msw/node is not available
    console.warn('MSW Node.js server not available, using mock server');
    server = {
        listen: () => { },
        resetHandlers: () => { },
        close: () => { },
        use: () => { },
    };
}

export { server };
