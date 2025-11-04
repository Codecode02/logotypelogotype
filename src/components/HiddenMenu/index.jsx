import Navigation from "../Navigation";
import "./style.scss";
import logo from "../../assets/images/logo.png";
import Divider from "../Divider";

function HiddenMenu({ navMenu,closeHidMenu,isHiddenMenuOpen}) {
    return (
        <div className={isHiddenMenuOpen?"hidden-menu-overlay visible":"hidden-menu-overlay"} onClick={closeHidMenu}>
            <div className={isHiddenMenuOpen?"hidden-menu open":"hidden-menu"} onClick={(e)=>e.stopPropagation()}>
                <div className="hidden-menu-header">
                    <a href='/' className='hidden-menu-logo-holder'>
                        <img src={logo} alt='logo' className='logo hidden-menu-logo'/>
                    </a>
                    <button type="button" className="hidden-menu-close-btn" onClick={closeHidMenu}>
                        <i className="icon-close hidden-menu-close-icon"></i>
                    </button>
                </div>
                <Divider orientation="horizontal" color="#E9E9E9" margin="0"/>
                <div className="hidden-menu-content">
                    <Navigation navMenu={navMenu}  closeHidMenu={closeHidMenu} isHiddenMenuOpen={isHiddenMenuOpen}/>
                </div>
            </div>
        </div>
    );
}

export default HiddenMenu;