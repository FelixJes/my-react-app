import { useState, useEffect } from "react"
import slowFetch from "./slowFetch"
import { describeWeather } from "./weatherCodes";

const BASEURL = 'https://api.open-meteo.com/v1/forecast';

export default function WeatherDetails({ selectedLocation }) {

    const [weatherDetails, setWeatherDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        setWeatherDetails(null);

        const abortController = new AbortController();

        async function fetchWeatherDetails() {
            try {
                const FETCHURL = `${BASEURL}?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
                const response = await slowFetch(FETCHURL, { signal: abortController.signal });
                const data = await response.json().catch(() => null);
                if (!response.ok) throw new Error(data?.reason ?? `Request failed with status ${response.status}`);
                setWeatherDetails(data);
            } catch (error) {
                if (error.name === 'AbortError') return;
                setError(error);
            } finally {
                if (!abortController.signal.aborted) setLoading(false)
            }
        }
        fetchWeatherDetails();
        return () =>
            abortController.abort();
    }, [selectedLocation])


    if (loading) return <p>Loading Weather Details...</p>
    if (error) return <p>Failed to load weather Details : {error.message}</p>
    const { current, current_units: units } = weatherDetails;
    return (<>
        <h2>Weather Details for {selectedLocation.name}</h2>
        <p>Temperature : {current.temperature_2m}{units.temperature_2m} </p>
        <p>Humidity : {current.relative_humidity_2m}{units.relative_humidity_2m} </p>
        <p>Wind Speed : {current.wind_speed_10m}{units.wind_speed_10m} </p>
        <p>Weather : {describeWeather(current.weather_code)}</p>
    </>)
}