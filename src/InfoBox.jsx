import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
export default function InfoBox({ data }) {
    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHl8ZW58MHx8MHx8fDA%3D"
    const HOT_URL = "https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1bm55JTIwV2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
    const COLD_URL = "https://images.unsplash.com/photo-1674407866481-a39b2239f771?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D"
    const RAIN_URL = "https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.webp?a=1&b=1&s=612x612&w=0&k=20&c=AqmeafeXtSEbnuq1mxdDr9nSrXunta3huhlXpLRMnes="
    return (
        <div className='InfoBox'>
            <h3>WeatherInfo - {data.weather}</h3>
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }} style={{width: "550px", marginTop: "10px" }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={data.humidity > 70 ? RAIN_URL : data.temp > 25 ? HOT_URL : COLD_URL}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {data.city} {data.humidity > 70 ? <ThunderstormIcon/> : data.temp > 25 ? <SunnyIcon/> : <AcUnitIcon/>}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature = {data.temp}&deg;C</p>
                            <p>Humidity = {data.humidity}</p>
                            <p>MinTemperature = {data.tempMin}&deg;C</p>
                            <p>MaxTemperature = {data.tempMax}&deg;C</p>
                            <p>The weather can be described as {data.weather} and it feels like {data.feelsLike}</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}