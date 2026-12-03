function formatValue(value, unit, decimals = 0) {
    return Number.isFinite(value)
        ? `${value.toFixed(decimals)}${unit}`
        : 'Unavailable'
}

export default function WeatherCard({ weather }) {
    const condition = weather.weather[0]
    const windKph = Number.isFinite(weather.wind?.speed)
        ? weather.wind.speed * 3.6
        : null

    return (
        <section className="weather-card" aria-labelledby="city-name">
            <p className="card-label">Current weather</p>

            <h2 id="city-name">
                {weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ''}
            </h2>

            {condition.icon && (
                <img
                    className="weather-icon"
                    src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                    alt={condition.description}
                    width="100"
                    height="100"
                />
            )}

            <p className="temperature">
                {formatValue(weather.main.temp, '°C')}
            </p>

            <p className="condition">{condition.description}</p>

            <dl className="weather-details">
                <div>
                    <dt>Feels like</dt>
                    <dd>{formatValue(weather.main.feels_like, '°C')}</dd>
                </div>

                <div>
                    <dt>Humidity</dt>
                    <dd>{formatValue(weather.main.humidity, '%')}</dd>
                </div>

                <div>
                    <dt>Wind</dt>
                    <dd>{formatValue(windKph, ' km/h', 1)}</dd>
                </div>

                <div>
                    <dt>Pressure</dt>
                    <dd>{formatValue(weather.main.pressure, ' hPa')}</dd>
                </div>
            </dl>
        </section>
    )
}
