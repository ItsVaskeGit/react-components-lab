
import WeatherIcon from "./WeatherIcon.jsx";
import WeatherData from "./WeatherData.jsx";
import './WeatherForecast.css';

const WeatherForecast = (props) => {
    return (
        <>
            <h1>Local Weather</h1>
            <section>
                <div className="weather">
                    <WeatherIcon imageSrc={props.imageSource} imageAlt={props.imageAlt}></WeatherIcon>
                    <WeatherData conditions={props.conditions} time={props.time} day={props.day}></WeatherData>
                </div>
            </section>
        </>
    );
}

export default WeatherForecast;