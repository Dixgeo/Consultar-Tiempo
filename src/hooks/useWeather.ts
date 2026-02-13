import { useState } from 'react';
import axios from 'axios';
import type { Weather } from '../types';
import Swal from 'sweetalert2';


export default function useWeather() {
    const [weather, setWeather] = useState<Weather | null>(null);
    const [loading, setLoading] = useState(false);
    const fetchWeather = async (city: string, country: string) => {
        setLoading(true);
        try {
        const apiKey = import.meta.env.VITE_API_KEY;
        const getCoords = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${apiKey}`);
        if(getCoords.status === 404) {
            Swal.fire({
                title: 'Error',
                text: 'No se encontró la ciudad',
                icon: 'error',
            });
            return;
        }
        const { coord: {lat, lon} } = getCoords.data;
        console.log(lat, lon);
        const getWeather = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`);
        const { main: {temp, humidity}, wind: {speed}, weather: [{description, icon}]} = getWeather.data;
        const tempCelsius = parseFloat((temp - 273.15).toFixed(2));
        console.log(tempCelsius, humidity, speed, description, icon);    
        setWeather({ name: city, country: country, temp: tempCelsius, humidity, speed, description, icon });
        } catch (error) {
            Swal.fire({
                title: 'Error',
                text: 'Error al obtener el clima',
                icon: 'error',
            });
        }
        finally {
            setLoading(false);
        }
    }
    return { fetchWeather, weather, loading };
}