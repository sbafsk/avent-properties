import { GET } from '@/app/auth/confirm/route'
import { NextRequest } from 'next/server'

// Mock Supabase client
jest.mock('@/lib/supabase/server', () => ({
    createClient: jest.fn(),
}))

// Mock Next.js redirect
jest.mock('next/navigation', () => ({
    redirect: jest.fn(),
}))

describe('/auth/confirm', () => {
    const mockSupabase = {
        auth: {
            verifyOtp: jest.fn(),
        },
    }

    beforeEach(() => {
        jest.clearAllMocks()
        const { createClient } = require('@/lib/supabase/server')
        createClient.mockResolvedValue(mockSupabase)
    })

    it('should redirect to error when token_hash is missing', async () => {
        const { redirect } = require('next/navigation')

        const request = new NextRequest('http://localhost:3000/auth/confirm?type=signup')
        await GET(request)

        expect(redirect).toHaveBeenCalledWith('/error')
    })

    it('should redirect to error when type is missing', async () => {
        const { redirect } = require('next/navigation')

        const request = new NextRequest('http://localhost:3000/auth/confirm?token_hash=abc123')
        await GET(request)

        expect(redirect).toHaveBeenCalledWith('/error')
    })

    it('should verify OTP and redirect to next URL on success', async () => {
        const { redirect } = require('next/navigation')
        mockSupabase.auth.verifyOtp.mockResolvedValue({ error: null })

        const request = new NextRequest('http://localhost:3000/auth/confirm?token_hash=abc123&type=signup&next=/dashboard')
        await GET(request)

        expect(mockSupabase.auth.verifyOtp).toHaveBeenCalledWith({
            type: 'signup',
            token_hash: 'abc123',
        })
        expect(redirect).toHaveBeenCalledWith('/dashboard')
    })

    it('should redirect to root when next parameter is not provided', async () => {
        const { redirect } = require('next/navigation')
        mockSupabase.auth.verifyOtp.mockResolvedValue({ error: null })

        const request = new NextRequest('http://localhost:3000/auth/confirm?token_hash=abc123&type=signup')
        await GET(request)

        expect(redirect).toHaveBeenCalledWith('/')
    })

    it('should redirect to error when OTP verification fails', async () => {
        const { redirect } = require('next/navigation')
        mockSupabase.auth.verifyOtp.mockResolvedValue({
            error: { message: 'Invalid token' }
        })

        const request = new NextRequest('http://localhost:3000/auth/confirm?token_hash=invalid&type=signup')
        await GET(request)

        expect(mockSupabase.auth.verifyOtp).toHaveBeenCalledWith({
            type: 'signup',
            token_hash: 'invalid',
        })
        expect(redirect).toHaveBeenCalledWith('/error')
    })

    it('should handle different OTP types', async () => {
        const { redirect } = require('next/navigation')
        mockSupabase.auth.verifyOtp.mockResolvedValue({ error: null })

        const request = new NextRequest('http://localhost:3000/auth/confirm?token_hash=abc123&type=recovery')
        await GET(request)

        expect(mockSupabase.auth.verifyOtp).toHaveBeenCalledWith({
            type: 'recovery',
            token_hash: 'abc123',
        })
        expect(redirect).toHaveBeenCalledWith('/')
    })
})
