import { useState } from "react";
import useCitySearch from "./useCitySearch";
import useDebounce from "./useDebounce";
import './cities.css'


export default function CitySearch() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);
    const { loading, error, cities } = useCitySearch(debouncedQuery);

    const isPending = query !== debouncedQuery;
    return <>
        <input type="search" name="city" id="city" value={query} onChange={(event) => {
            const value = event.target.value;
            setQuery(value);
        }} placeholder="Type at least 2 characters" />
        {query.trim().length < 2 ? <p>Type at least 2 characters</p> :
            <CitiesList cities={cities} loading={loading || isPending} error={error}></CitiesList>
        }
    </>
}

function CitiesList({ loading, error, cities }) {
    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>
    if (cities.length === 0) return <p>No Cities Found</p>
    return <>
        {cities.map((city) => (<div key={city.id} className="container">
            <p>City name: {city.name ?? '--'}</p>
            <p>Population: {city.population ?? '--'}</p>
            <p>State: {city.admin1 ?? '--'}</p>
            <p>Country: {city.country ?? '--'} </p>
        </div>))}
    </>
}