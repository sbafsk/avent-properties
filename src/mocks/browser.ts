import { worker } from '../../__tests__/mocks/browser';

// Start MSW worker in development
if (process.env.NODE_ENV === 'development') {
    worker.start({
        onUnhandledRequest: 'warn',
    });
}
