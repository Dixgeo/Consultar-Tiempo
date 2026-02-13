import { countries } from '../../data/countries';
import styles from './Form.module.css';
import { useState } from 'react';
import Swal from 'sweetalert2';



export default function Form({ fetchWeather }: { fetchWeather: (city: string, country: string) => void }) {
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(city.trim() === '' || country.trim() === '') {
            Swal.fire({
                title: 'Error',
                text: 'Todos los campos son obligatorios',
                icon: 'error',
            });
            return;
        }
        fetchWeather(city, country);
    }
    return (
    <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="city" className={styles.label}>Ciudad</label>
        <div className={styles.field}>
            <input 
                id="city"
                type="text" 
                placeholder="Ciudad" 
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
        </div>
        <label htmlFor="country" className={styles.label}>País</label>
        <div className={styles.field}>
            <select name="country" id="country" value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="">-- Selecciona un país --</option>
                {countries.map((country) => (
                    <option 
                        key={country.code} 
                        value={country.code}
                    >{country.name}</option>
                ))}
            </select>
        </div>
        <input className={styles.button} type="submit" value='Consultar Clima'/>
    </form>
  )
}
