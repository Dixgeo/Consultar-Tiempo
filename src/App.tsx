
import styles from './App.module.css';
import Form from './components/Form/Form';
import WeatherDisplay from './components/Weather/WeatherDisplay';
import useWeather from './hooks/useWeather';
import type { Weather } from './types';
import Spinner from './components/Spinner/Spinner';

function App() {

  const { weather, fetchWeather, loading } = useWeather();
  return (
    <>
     <h1 className={styles.title}>Buscador de Clima</h1>
     <div className={styles.container}>
        <Form fetchWeather={fetchWeather}/>
        {loading ? <Spinner /> : <WeatherDisplay weather={weather as Weather}/>}
     </div>
    </>
  )
}

export default App
