import './previsaoDiaria.css'

function PrevisaoDiaria()
{
    return(
        <div id='container-pd'>
            <h2>Daily forecast</h2>
            <div id='cards'>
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
    return <div className='item' id='card-pd'>d</div>
}

export default PrevisaoDiaria