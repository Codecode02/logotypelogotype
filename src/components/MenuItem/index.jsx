import { useState } from "react";
import "./style.scss";
import Divider from "../Divider";


function MenuItem({ item,closeHidMenu,isOpened, onToggle  }) {
    const [mobDrpIsOpened, setMobDrpIsOpened] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    
    return (
        <div className={`header-nav-list-item ${mobDrpIsOpened ? "opened" : ""}`} onClick={() => setMobDrpIsOpened(!mobDrpIsOpened)}>
            {
                hasChildren ? (
                    <div href={item.link || "#"} className="header-nav-link" >
                        <span className="header-nav-link-text">{item.label}</span>
                        {
                            hasChildren && (
                                <button type="button" className="header-nav-chevron-btn"><i className="icon-chevron nav-open-icon"></i></button>
                            )
                        }
                    </div>
                ) : (
                     <a href={item.link || "#"} className="header-nav-link">
                        <span className="header-nav-link-text">{item.label}</span>
                        {
                            hasChildren && (
                                <button type="button" className="header-nav-chevron-btn"><i className="icon-chevron nav-open-icon"></i></button>
                            )
                        }
                    </a>
                )
            }

            {

                hasChildren && (
                    <div className="header-inner-nav-list" onClick={(e)=>e.stopPropagation()}>
                        <div className="nav-inner">
                            {
                                item.children.map((child, index) => (
                                    <>
                                        <MenuItem key={index} item={child} />
                                        <Divider margin="0" color="#E9E9E9" orientation="horizontal" />
                                    </>
                                ))
                            }
                        </div>
                    </div>
                )
            }
        </div>
    );
}

export default MenuItem;