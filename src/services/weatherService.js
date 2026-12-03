import { throwError, timeout } from 'rxjs'
import { fromFetch } from 'rxjs/fetch'

export function getWeather(city) {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

    if (!apiKey) {
        return throwError(() => new Error('Weather API key is missing.'))
    }

    const params = new URLSearchParams({
        q: city.trim(),
        appid: apiKey,
        units: 'metric',
    })

    const url = `https://api.openweathermap.org/data/2.5/weather?${params}`

    return fromFetch(url, {
        selector: async (response) => {
            if (response.status === 404) {
                throw new Error('City not found. Check the spelling and try again.')
            }

            if (response.status === 401) {
                throw new Error('The API key is invalid or not active yet.')
            }

            if (response.status === 429) {
                throw new Error('Too many requests. Please try again later.')
            }

            if (!response.ok) {
                throw new Error('Weather is unavailable. Please try again.')
            }

            return response.json()
        },
    }).pipe(timeout(12000))
}