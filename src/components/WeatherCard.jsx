function formatValue(value, unit, decimals = 0) {
    return Number.isFinite(value)
        ? `${value.toFixed(decimals)}${unit}`
        : 'Unavailable'
}

export default function WeatherCard({ weather }) {
    const current = weather.periods[0]

    return (
        <section className="weather-card" aria-labelledby="city-name">
            <p className="card-label">Current weather</p>

            <h2 id="city-name">
                {weather.place.name}, {weather.place.country.toUpperCase()}
            </h2>

            {current.icon && (
                <img
                    className="weather-icon"
                    src={`https://cdn.aerisapi.com/wxicons/v2/${current.icon}`}
                    alt={current.weather}
                    width="100"
                    height="100"
                />
            )}

            <p className="temperature">
                {formatValue(current.tempC, '°C')}
            </p>

            <p className="condition">{current.weather}</p>

            <dl className="weather-details">
                <div>
                    <dt>Feels like</dt>
                    <dd>{formatValue(current.feelslikeC, '°C')}</dd>
                </div>

                <div>
                    <dt>Humidity</dt>
                    <dd>{formatValue(current.humidity, '%')}</dd>
                </div>

                <div>
                    <dt>Wind</dt>
                    <dd>{formatValue(current.windSpeedKPH, ' km/h', 1)}</dd>
                </div>

                <div>
                    <dt>Pressure</dt>
                    <dd>{formatValue(current.pressureMB, ' hPa')}</dd>
                </div>
            </dl>
        </section>
    )
}