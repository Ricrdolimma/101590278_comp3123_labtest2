import { useEffect, useState } from 'react'
import WeatherCard from './components/WeatherCard'
import { getWeather } from './services/weatherService'
import './App.css'

export default function App() {
  const [city, setCity] = useState('Toronto,ON,CA')
  const [request, setRequest] = useState({ city: 'Toronto,ON,CA' })
  const [inputError, setInputError] = useState('')

  const [result, setResult] = useState({
    weather: null,
    loading: true,
    error: '',
  })

  useEffect(() => {
    const subscription = getWeather(request.city).subscribe({
      next: (weather) => {
        setResult({ weather, loading: false, error: '' })
      },
      error: (error) => {
        let message = error.message

        if (error.name === 'TimeoutError') {
          message = 'The request timed out. Please try again.'
        } else if (error instanceof TypeError) {
          message = 'Cannot connect. Check your internet and try again.'
        }

        setResult({ weather: null, loading: false, error: message })
      },
    })

    // Cancel the previous request when the city changes or App unmounts.
    return () => subscription.unsubscribe()
  }, [request])

  function handleSearch(event) {
    event.preventDefault()

    const trimmedCity = city.trim()

    if (!trimmedCity) {
      setInputError('Please enter a city name.')
      return
    }

    setInputError('')
    setResult({ weather: null, loading: true, error: '' })
    setRequest({ city: trimmedCity })
  }

  return (
      <main className="weather-app">
        <header className="app-header">
          <p className="eyebrow">YOUR DAILY WEATHER</p>
          <h1>Weather Now</h1>
          <p>Find out what the skies have in store.</p>
        </header>

        <form className="search-form" onSubmit={handleSearch}>
          <label htmlFor="city">Search by city</label>

          <div className="search-controls">
            <input
                id="city"
                type="text"
                placeholder="Try Toronto or London, GB"
                value={city}
                onChange={(event) => {
                  setCity(event.target.value)
                  setInputError('')
                }}
                aria-invalid={Boolean(inputError)}
                aria-describedby={inputError ? 'input-error' : undefined}
                required
            />

            <button type="submit" disabled={result.loading}>
              {result.loading ? 'Loading…' : 'Search'}
            </button>
          </div>

          {inputError && (
              <p id="input-error" className="error-message" role="alert">
                {inputError}
              </p>
          )}
        </form>

        <div className="weather-result" aria-busy={result.loading}>
          {result.loading && (
              <p className="status-message" role="status">
                Getting weather for {request.city}…
              </p>
          )}

          {result.error && (
              <p className="error-message" role="alert">
                {result.error}
              </p>
          )}

          {result.weather && <WeatherCard weather={result.weather} />}
        </div>

        <footer className="app-footer">
          Weather data from{' '}
          <a href="https://www.xweather.com/" target="_blank" rel="noreferrer">
            Xweather
          </a>
          <p>101590278 · COMP3123 Lab Test 2</p>
        </footer>
      </main>
  )
}