import { GET, POST } from '@/app/api/graphql/route'
import { NextRequest } from 'next/server'
import { server } from '../../mocks/server'
import { http, HttpResponse } from 'msw'

// Mock the GraphQL server and context
jest.mock('@apollo/server', () => ({
    ApolloServer: jest.fn().mockImplementation(() => ({
        startInBackgroundHandlingStartupErrorsByLoggingAndFailingAllRequests: jest.fn(),
        executeOperation: jest.fn(),
    })),
}))

jest.mock('@/lib/graphql/context', () => ({
    createContext: jest.fn().mockResolvedValue({}),
}))

jest.mock('@/lib/graphql/query-complexity', () => ({
    createComplexityRule: jest.fn().mockReturnValue({}),
}))

describe('/api/graphql', () => {
    const mockServer = {
        startInBackgroundHandlingStartupErrorsByLoggingAndFailingAllRequests: jest.fn(),
        executeOperation: jest.fn(),
    }

    beforeEach(() => {
        jest.clearAllMocks()
        // Reset the server started flag
        jest.resetModules()
    })

    describe('GET', () => {
        it('should return 400 when query parameter is missing', async () => {
            const request = new NextRequest('http://localhost:3000/api/graphql')
            const response = await GET(request)

            expect(response.status).toBe(400)
            const text = await response.text()
            expect(text).toBe('Query parameter is required')
        })

        it('should execute GraphQL query successfully', async () => {
            const mockResult = { data: { properties: [] } }
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue(mockResult)

            const request = new NextRequest('http://localhost:3000/api/graphql?query={properties{id}}')
            const response = await GET(request)

            expect(response.status).toBe(200)
            const data = await response.json()
            expect(data).toEqual(mockResult)
        })

        it('should handle variables parameter', async () => {
            const mockResult = { data: { property: { id: '1' } } }
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue(mockResult)

            const variables = JSON.stringify({ id: '1' })
            const request = new NextRequest(`http://localhost:3000/api/graphql?query={property(id:"1"){id}}&variables=${encodeURIComponent(variables)}`)
            const response = await GET(request)

            expect(response.status).toBe(200)
            expect(serverInstance.executeOperation).toHaveBeenCalledWith(
                expect.objectContaining({
                    query: '{property(id:"1"){id}}',
                    variables: { id: '1' },
                }),
                expect.any(Object)
            )
        })

        it('should handle operationName parameter', async () => {
            const mockResult = { data: { properties: [] } }
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue(mockResult)

            const request = new NextRequest('http://localhost:3000/api/graphql?query={properties{id}}&operationName=GetProperties')
            const response = await GET(request)

            expect(response.status).toBe(200)
            expect(serverInstance.executeOperation).toHaveBeenCalledWith(
                expect.objectContaining({
                    query: '{properties{id}}',
                    operationName: 'GetProperties',
                }),
                expect.any(Object)
            )
        })

        it('should return 500 on server error', async () => {
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockRejectedValue(new Error('Server error'))

            const request = new NextRequest('http://localhost:3000/api/graphql?query={properties{id}}')
            const response = await GET(request)

            expect(response.status).toBe(500)
            const text = await response.text()
            expect(text).toBe('Internal Server Error')
        })

        it('should work with MSW for realistic API testing', async () => {
            // Use MSW to mock the GraphQL response
            server.use(
                http.post('/api/graphql', () => {
                    return HttpResponse.json({
                        data: {
                            properties: [
                                { id: '1', title: 'Test Property' },
                                { id: '2', title: 'Another Property' }
                            ]
                        }
                    })
                })
            )

            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue({
                data: {
                    properties: [
                        { id: '1', title: 'Test Property' },
                        { id: '2', title: 'Another Property' }
                    ]
                }
            })

            const request = new NextRequest('http://localhost:3000/api/graphql?query={properties{id,title}}')
            const response = await GET(request)

            expect(response.status).toBe(200)
            const data = await response.json()
            expect(data.data.properties).toHaveLength(2)
            expect(data.data.properties[0]).toHaveProperty('id', '1')
            expect(data.data.properties[0]).toHaveProperty('title', 'Test Property')
        })
    })

    describe('POST', () => {
        it('should return 400 when query is missing in body', async () => {
            const request = new NextRequest('http://localhost:3000/api/graphql', {
                method: 'POST',
                body: JSON.stringify({}),
                headers: { 'Content-Type': 'application/json' },
            })

            const response = await POST(request)
            expect(response.status).toBe(400)
            const text = await response.text()
            expect(text).toBe('Query is required in request body')
        })

        it('should execute GraphQL mutation successfully', async () => {
            const mockResult = { data: { createProperty: { id: '1' } } }
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue(mockResult)

            const request = new NextRequest('http://localhost:3000/api/graphql', {
                method: 'POST',
                body: JSON.stringify({
                    query: 'mutation { createProperty(input: {}) { id } }',
                    variables: { input: {} },
                }),
                headers: { 'Content-Type': 'application/json' },
            })

            const response = await POST(request)
            expect(response.status).toBe(200)
            const data = await response.json()
            expect(data).toEqual(mockResult)
        })

        it('should handle operationName in POST body', async () => {
            const mockResult = { data: { properties: [] } }
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockResolvedValue(mockResult)

            const request = new NextRequest('http://localhost:3000/api/graphql', {
                method: 'POST',
                body: JSON.stringify({
                    query: '{ properties { id } }',
                    operationName: 'GetProperties',
                }),
                headers: { 'Content-Type': 'application/json' },
            })

            const response = await POST(request)
            expect(response.status).toBe(200)
            expect(serverInstance.executeOperation).toHaveBeenCalledWith(
                expect.objectContaining({
                    query: '{ properties { id } }',
                    operationName: 'GetProperties',
                }),
                expect.any(Object)
            )
        })

        it('should return 500 on server error', async () => {
            const { ApolloServer } = require('@apollo/server')
            const serverInstance = new ApolloServer()
            serverInstance.executeOperation.mockRejectedValue(new Error('Server error'))

            const request = new NextRequest('http://localhost:3000/api/graphql', {
                method: 'POST',
                body: JSON.stringify({
                    query: '{ properties { id } }',
                }),
                headers: { 'Content-Type': 'application/json' },
            })

            const response = await POST(request)
            expect(response.status).toBe(500)
            const text = await response.text()
            expect(text).toBe('Internal Server Error')
        })
    })
})
