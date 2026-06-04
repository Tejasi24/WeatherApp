import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';
import './SearchBox.css'

export default function ({ addWeatherInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;
    let getWeatherInfo = async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        let jsonResponse = await response.json();
        if (jsonResponse.cod !== 200) {
            throw new Error("City not found");
        }
        console.log(jsonResponse);
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description
        }
        console.log(result);
        return result;
    }
    useEffect(() => {
        async function firstInfo() {
            let response = await fetch(`${API_URL}?q=Thane&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json();
            if (jsonResponse.cod !== 200) {
                throw new Error("City not found");
            }
            console.log(jsonResponse);
            let result = {
                city: "Thane",
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description
            }
            addWeatherInfo(result);
        }
        firstInfo();
    }, [])
    let handleChange = (event) => {
        setCity(event.target.value);
    }
    let handleSubmit = async (event) => {
        event.preventDefault();
        try {
            let newInfo = await getWeatherInfo();

            addWeatherInfo(newInfo);
            setError(false);
        } catch (err) {
            setError(true);
        }
        setCity("");
    };
    return (
        <div className='searchBox'>
            <form onSubmit={handleSubmit}>
                <TextField value={city} onChange={handleChange} id="city" label="City Name" required variant="outlined" />
                <br /><br />
                <Button type="submit" variant="contained">
                    Search
                </Button>
                {error && <p>No such Place exists!</p>}
            </form>
        </div>
    );
}