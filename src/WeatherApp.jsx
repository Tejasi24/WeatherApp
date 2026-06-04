import { useState } from "react";
import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";

export default function WeatherApp() {
    let [info, setInfo] = useState({});
    let addWeatherInfo = (obj) => {
        setInfo(obj);
    }
    return (
        <div>
            <SearchBox addWeatherInfo={addWeatherInfo} />
            <InfoBox data={info}/>
        </div>
    );
}