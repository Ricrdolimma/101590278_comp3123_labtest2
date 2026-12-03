export default function WeatherCard({ weather }) {
    const condition = weather.weather[0]

    return (
        <section className="weather-card" aria-labelledby="city-name">
            <p className="card-label">Current weather</p>

            <h2 id="city-name">
                {weather.name}, {weather.sys.country}
            </h2>

            <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                alt={condition.description}
                width="100"
                height="100"
            />

            <p className="temperature">
                {Math.round(weather.main.temp)}°C
            </p>

            <p className="condition">{condition.description}</p>

            <dl className="weather-details">
                <div>
                    <dt>Feels like</dt>
                    <dd>{Math.round(weather.main.feels_like)}°C</dd>
                </div>

                <div>
                    <dt>Humidity</dt>
                    <dd>{weather.main.humidity}%</dd>
                </div>

                <div>
                    <dt>Wind</dt>
                    <dd>{(weather.wind.speed * 3.6).toFixed(1)} km/h</dd>
                </div>

                <div>
                    <dt>Pressure</dt>
                    <dd>{weather.main.pressure} hPa</dd>
                </div>
            </dl>
        </section>
    )
}