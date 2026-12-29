import './previsaoHoraria.css'
import phIconeTemp from '../../assets/icon-snow.webp'

function PrevisaoHoraria()
{
    return(
        <div className="item" id="previsao-horaria">
            <div id="box-titulo-select">
                <h2> Hourly forecast </h2>
                <select name="" id="">
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                </select>
            </div>

            <div id="box-cards-ph">
                <CardPH />
                <CardPH />
                <CardPH />
                <CardPH />
                <CardPH />
                <CardPH />
                <CardPH />
                <CardPH />
            </div>
        </div>
    )
}

function CardPH()
{
    return(
        <div className="card-ph">
            <div className="box-icon-h">
                <img src={phIconeTemp} alt="Icone temperatura" />
                <p> 3 PM </p>
            </div>
            <p className="card-ph-temp"> 20° </p>
        </div>
    )
}

export default PrevisaoHoraria