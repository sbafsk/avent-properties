// Polyfills for Node.js APIs in jsdom environment
import { TextEncoder, TextDecoder } from 'util';
import 'whatwg-fetch';

// @ts-ignore - Polyfill assignment
global.TextEncoder = TextEncoder;
// @ts-ignore - Polyfill assignment
global.TextDecoder = TextDecoder;

// Add Request polyfill if needed
if (typeof global.Request === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.Request = class Request {
        constructor(input: any, init?: any) {
            this.url = typeof input === 'string' ? input : input.url;
            this.method = init?.method || 'GET';
            this.headers = new (global.Headers as any)(init?.headers);
            this.body = init?.body;
        }
        url: string;
        method: string;
        headers: any;
        body: any;
        
        async json() {
            return JSON.parse(this.body);
        }
        
        async text() {
            return this.body;
        }
    } as any;
}

// Add Response polyfill without importing whatwg-fetch
if (typeof global.Response === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.Response = class Response {
        constructor(body?: any, init?: any) {
            this.body = body;
            this.status = init?.status || 200;
            this.statusText = init?.statusText || 'OK';
            this.headers = new (global.Headers as any)(init?.headers);
        }
        body: any;
        status: number;
        statusText: string;
        headers: any;

        async json() {
            return JSON.parse(this.body);
        }

        async text() {
            return this.body;
        }
    } as any;
}

if (typeof global.Headers === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.Headers = class Headers {
        private headers: Map<string, string> = new Map();

        constructor(init?: any) {
            if (init) {
                Object.entries(init).forEach(([key, value]) => {
                    this.headers.set(key.toLowerCase(), value as string);
                });
            }
        }

        get(name: string) {
            return this.headers.get(name.toLowerCase());
        }

        set(name: string, value: string) {
            this.headers.set(name.toLowerCase(), value);
        }

        has(name: string) {
            return this.headers.has(name.toLowerCase());
        }
    } as any;
}

// Add BroadcastChannel polyfill
if (typeof global.BroadcastChannel === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.BroadcastChannel = class BroadcastChannel {
        constructor(name: string) {
            this.name = name;
        }
        name: string;
        postMessage = jest.fn();
        addEventListener = jest.fn();
        removeEventListener = jest.fn();
        close = jest.fn();
    } as any;
}

// Additional polyfills that might be needed
if (typeof global.Blob === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.Blob = class Blob {
        constructor(parts: any[] = [], options: any = {}) {
            this.parts = parts;
            this.options = options;
        }
        parts: any[];
        options: any;
    } as any;
}

if (typeof global.File === 'undefined') {
    // @ts-ignore - Polyfill assignment
    global.File = class File extends (global.Blob as any) {
        constructor(parts: any[], filename: string, options: any = {}) {
            super(parts, options);
            this.name = filename;
        }
        name: string;
    } as any;
}
