export async function handleWeather(req, res, env = process.env) {
    function send(status, body) {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'no-store')
        res.end(JSON.stringify(body))
    }

    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET')
        return send(405, { message: 'Only GET requests are allowed.' })
    }

    const url = new URL(req.url, 'http://localhost')
    const city = url.searchParams.get('city')?.trim()

    if (!city || city.length > 150) {
        return send(400, { message: 'Enter a valid city name.' })
    }

    const clientId = env.XWEATHER_CLIENT_ID
    const clientSecret = env.XWEATHER_CLIENT_SECRET

    if (!clientId || !clientSecret) {
        return send(500, { message: 'Weather credentials are missing.' })
    }

    const location = city
        .toLowerCase()
        .split(',')
        .map((part) => part.trim())
        .join(',')

    const params = new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
    })

    const endpoint =
        `https://data.api.xweather.com/conditions/` +
        `${encodeURIComponent(location)}?${params}`

    try {
        const response = await fetch(endpoint, {
            signal: AbortSignal.timeout(10000),
        })

        if (!response.ok) {
            return send(502, {
                message: 'The weather provider could not complete the request.',
            })
        }

        const data = await response.json()

        if (!data.success || !data.response?.[0]?.periods?.[0]) {
            return send(404, {
                message: 'Weather not found. Try City,State,Country.',
            })
        }

        return send(200, data.response[0])
    } catch (error) {
        const timedOut = error.name === 'TimeoutError'

        return send(timedOut ? 504 : 502, {
            message: timedOut
                ? 'The weather request timed out. Please try again.'
                : 'Cannot connect to the weather provider.',
        })
    }
}

export default function handler(req, res) {
    return handleWeather(req, res)
}