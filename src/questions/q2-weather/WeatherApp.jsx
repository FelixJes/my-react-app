import { useEffect, useState } from "react"

import LocationList from "./LocationList";
import WeatherDetails from "./WeatherDetails";
import './weather.css';



export default function WeatherApp() {

    const [locations, setLocations] = useState([]);
    const [city, setCity] = useState(null);
    const [locationLoading, setLocationLoading] = useState(true);
    const [error, setError] = useState(null);
    async function fetchLocations(abortController) {
        try {
            const response = await fetch('/data/locations.json', { signal: abortController.signal });
            if (!response.ok) throw new Error("Failed to fetch location");
            const data = await response.json();
            setLocations(data);
        } catch (error) {
            if (error.name === 'AbortError') return;
            setError(error);
        } finally {
            if (!abortController.signal.aborted) setLocationLoading(false);
        }

    }

    function handleCheckedCity(event) {
        const { id, checked } = event.target
        if (checked) {
            setCity(id);
        } else {
            setCity(null);
        }
    }


    useEffect(() => {
        const abortController = new AbortController();
        fetchLocations(abortController);
        return () => abortController.abort();
    }, []);

    const selectedLocation = locations.find((location) => location.id === city);

    if (locationLoading) return <p>Locations Loading...</p>
    if (error) return <p>Error Loading Data : {error.message}</p>
    return (<>
        <p>Selected City: {selectedLocation ? selectedLocation.name : 'None'}</p>
        {locations.length > 0 ? <LocationList locations={locations} handleCheckedCity={handleCheckedCity} city={city}></LocationList> : <p>No locations Found</p>}
        {selectedLocation ? <WeatherDetails key={selectedLocation.id} selectedLocation={selectedLocation}></WeatherDetails> : <p>Select a location to see the weather</p>}
    </>)
}