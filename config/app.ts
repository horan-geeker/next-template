export const appConfig = {
    get webDomain() {
        return process.env.NEXT_PUBLIC_APP_URL || 'https://example.com'
    },
    get apiDomain() {
        return process.env.NODE_ENV === 'production'
            ? 'https://api.example.com'
            : 'http://test-api.example.com'
    }
}
