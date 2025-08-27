import Logo from '../Logo';
import OpcoesHeader from '../OpcoesHeader';
import './style.css';


function Header(){
    return (
        <header className="App-header">
        <Logo/>
        <OpcoesHeader/>
        </header>
    )
}

export default Header;