import { timeout } from 'rxjs'
import { fromFetch } from 'rxjs/fetch'

export function getWeather(city) {
    const params = new URLSearchParams({ city: city.trim() })

    return fromFetch(`/api/weather?${params}`, {
        selector: async (response) => {
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Unable to fetch weather.')
            }

            if (!data.name || !data.main || !data.weather?.[0]) {
                throw new Error('The weather response is incomplete.')
            }

            return data
        },
    }).pipe(timeout(15000))
}
