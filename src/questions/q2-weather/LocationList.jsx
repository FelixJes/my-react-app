
export default function LocationList({ locations, handleCheckedCity, city }) {
    return (<>
        {locations.map((location) => {
            return <div key={location.id} className="container" >
                <input type="checkbox" checked={location.id === city} name={location.name} id={location.id} onChange={(event) => handleCheckedCity(event)} />
                <p>{location.name} - {location.country}</p>
            </div>
        })}
    </>)
}