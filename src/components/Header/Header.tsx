import './header.css'
import logo from '../../assets/logo.svg'
import iconUnits from '../../assets/icon-units.svg'
import iconDropDown from '../../assets/icon-dropdown.svg'

function Header()
{
    return (
        <header>
            <div className='box-img'><img src={logo} /></div>
            <DropDown />
        </header>
    )
}

function DropDown()
{
    /**
     * @description Abre e fecha o dropDown quando clicar no botão e também fecha se clicar em
     * qualquer lugar da página.
     */
    function btnClick()
    {
        const dropDown = document.querySelector<HTMLElement>("#drop-down")!;
        const btn = document.querySelector<HTMLElement>("#btn-drop")!;

        if (dropDown.style.display == "none" || dropDown.style.display == "")
        {
            dropDown.style.display = "flex";
        }
        else
        {
            dropDown.style.display = "none";
        }

        document.addEventListener("click", function(event: MouseEvent)
        {
            const lugarClicado = event.target as HTMLElement;
            if (!btn.contains(lugarClicado) )
            {
                dropDown.style.display = "none";
            }
        });
        
    }

    return(
        <div id="box-btn">
            <button id="btn-drop" onClick={btnClick}><img src={iconUnits} alt="Icone de configuração" /> Units <img id="seta-drop-down" src={iconDropDown} alt="Seta drop down" /></button>
            <div id="drop-down">
                <button> Switch to Imperial </button>
                <p> Temperature </p>
                <RadioBtn name="temperatura" label="Celsius (°C)" value="celsius" />
                <RadioBtn name="temperatura" label="Fahrenheit (°F)" value="fahrenheit" />

                <hr />

                <p> Wind Speed </p>
                <RadioBtn name="velocidade" label="km/h" value="km/h" />
                <RadioBtn name="velocidade" label="mph" value="mph" />

                <hr />

                <p> Precipitaion </p>
                <RadioBtn name="precipitacao" label="Millimeters (mm)" value="mm" />
                <RadioBtn name="precipitacao" label="Inches (in)" value="in" />
            </div>
        </div> 
    )
}

interface RadioBtn
{
    name: string;
    label: string;
    value: string;
}

function RadioBtn(props: RadioBtn)
{
    return(
        <label className="box-radio-btn" htmlFor={props.name}> 
            {props.label} 
            <input type="radio" name={props.name} id={props.name} value={props.value} />
        </label>  
    )
}

export default Header