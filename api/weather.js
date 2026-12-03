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

    const apiKey = env.OPENWEATHER_API_KEY

    if (!apiKey) {
        return send(500, { message: 'OpenWeatherMap API key is missing.' })
    }

    const location = city
        .split(',')
        .map((part) => part.trim())
        .join(',')

    const params = new URLSearchParams({
        q: location,
        appid: apiKey,
        units: 'metric',
    })

    const endpoint =
        `https://api.openweathermap.org/data/2.5/weather?${params}`

    try {
        const response = await fetch(endpoint, {
            signal: AbortSignal.timeout(10000),
        })

        if (response.status === 404) {
            return send(404, { message: 'City not found. Check the spelling and try again.' })
        }

        if (response.status === 401) {
            return send(502, { message: 'The OpenWeatherMap API key is invalid or not active yet.' })
        }

        if (response.status === 429) {
            return send(429, { message: 'Too many weather requests. Please try again later.' })
        }

        if (!response.ok) {
            return send(502, {
                message: 'The weather provider could not complete the request.',
            })
        }

        const data = await response.json()

        if (!data.name || !data.main || !data.weather?.[0]) {
            return send(502, {
                message: 'The weather response is incomplete. Please try again.',
            })
        }

        return send(200, data)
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
