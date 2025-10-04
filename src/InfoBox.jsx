import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({Info}){
    const INIT_URL ="https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    
    const HOT_URL ="https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8SE9UJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL="https://images.unsplash.com/photo-1603726574752-a85dc808deab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fENPTEQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAIN_URL="https://images.unsplash.com/photo-1718917911088-23f5d4b0bacc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UkFJTlklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
   
    return (
        <div className="InfoBox">
            <div className="cardContainer">
              <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={Info.humidity > 80 
            ? RAIN_URL : Info.temp > 15 
            ? HOT_URL : COLD_URL}
        title="green iguana"
      />    
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {Info.city}{Info.humidity > 80 
            ?<ThunderstormIcon/>: Info.temp > 15 
            ?<SunnyIcon/> : <AcUnitIcon/>}
        
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
        <p>temperature = {Info.temp}&deg;C</p>
        <p>Humidity = {Info.humidity}</p>
        <p>Min Temp = {Info.tempMin}&deg;C</p>
        <p>Max temp = {Info.tempMax}&deg;C</p>
        <p>The weather can be describe as <i>{Info.weather}</i> and feels Like = {Info.feelslike}&deg;C</p>
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    )
}