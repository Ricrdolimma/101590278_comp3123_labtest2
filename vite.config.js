import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { handleWeather } from './api/weather.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  function attachWeatherApi(server) {
    server.middlewares.use('/api/weather', (req, res) => {
      return handleWeather(req, res, env)
    })
  }

  return {
    plugins: [
      react(),
      {
        name: 'weather-api',
        configureServer: attachWeatherApi,
        configurePreviewServer: attachWeatherApi,
      },
    ],
  }
})