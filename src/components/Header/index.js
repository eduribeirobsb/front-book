import Logo from '../Logo';
import OpcoesHeader from '../OpcoesHeader';
import './style.css';
import { Link } from 'react-router-dom';


function Header(){
    return (
        <header className="App-header">
        <Link to="">
            <Logo/>
        </Link>
        <OpcoesHeader/>
        </header>
    )
}

export default Header;