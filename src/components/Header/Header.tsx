import './header.css'
import logo from '../../assets/logo.svg'
import iconUnits from '../../assets/icon-units.svg'
import iconDropDown from '../../assets/icon-dropdown.svg'

function Header()
{
    return (
        <header>
            <div className='box-img'><img src={logo} /></div>
            <Select />
        </header>
    )
}

function Select()
{
    return(
        <div id="box-btn">
            <button><img src={iconUnits} alt="Icone de configuração" /> Units <img id="seta-drop-down" src={iconDropDown} alt="Seta drop down" /></button>
            <div id="drop-down">

            </div>
        </div>
        
    )
}

export default Header