import './header.css'
import logo from '../../assets/logo.svg'

function Header()
{
    return (
        <header>
            <div className='box-img'><img src={logo} /></div>
            <button>Units</button>
        </header>
    )
}

export default Header