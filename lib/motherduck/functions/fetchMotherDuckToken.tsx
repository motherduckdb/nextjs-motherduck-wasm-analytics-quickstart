export async function fetchMotherDuckToken(): Promise<string> {
    const response = await fetch('/api/md-token')
    if (!response.ok) {
        throw new Error(`Fetching a MotherDuck token failed with status ${response.status}`)
    }
    const { mdToken } = await response.json()
    return mdToken
}
