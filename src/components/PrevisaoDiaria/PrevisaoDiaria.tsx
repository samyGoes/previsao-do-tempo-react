import './previsaoDiaria.css'
import pdIconeTemp from '../../assets/icon-storm.webp'

function PrevisaoDiaria()
{
    return(
        <div id="container-pd">
            <h2>Daily forecast</h2>
            <div id="cards">
                <CardPD />
                <CardPD />
                <CardPD />
                <CardPD />
                <CardPD />
                <CardPD />
                <CardPD />
            </div> 
        </div>
    )
}

function CardPD()
{
    return(
        <div className="item card-pd">
            <div className="box-dia-icon">
                <h3>Tue</h3>
                <img src={pdIconeTemp} alt="Icone temperatura" />
            </div>
            <div className="box-temp-max-min">
                <p>20°</p>
                <p>14°</p>
            </div>
        </div>
    )
}

export default PrevisaoDiaria