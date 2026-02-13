import type { Weather } from '../../types';
import styles from './WeatherDisplay.module.css';
export default function WeatherDisplay({ weather }: { weather: Weather }) {
    console.log('weather', weather);
    return (
        <>
                {weather && (
                    <div>
                    <h2>Clima de {weather.name} {weather.country}</h2>
                    <p>Temperatura: {weather.temp}°C</p>
                    <p>Humedad: {weather.humidity}%</p>
                    <p>Velocidad del viento: {weather.speed} km/h</p>
                    <p>Descripción: {weather.description}</p>
                    <img src={`https://openweathermap.org/img/wn/${weather.icon}.png`} alt={weather.description} className={styles.weatherIcon} />
                </div>
        )}
        </>
    );
}
