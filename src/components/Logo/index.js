import './style.css'
import logo from '../../img/logo.png';

function Logo() {
  return (
        <div className="logo">
          <img src={logo} alt="Logo" />
          <p><b>JS</b>BOOK</p>
        </div>
  );
}

export default Logo;