import Divider from "../Divider";
import MenuItem from "../MenuItem";
import "./style.scss";
import { useState } from "react";

function Navigation({ navMenu, closeHidMenu, isHiddenMenuOpen }) {
  const [openedItem, setOpenedItem] = useState(null);
  return (
    <nav className='menu'>
      <ul className='navigation-list'>
        {
          navMenu.map((item, index) => (
            <>
              <MenuItem item={item} key={index} closeHidMenu={closeHidMenu} isHiddenMenuOpen={isHiddenMenuOpen}
                isOpened={openedItem === index}
                onToggle={() =>
                  setOpenedItem(openedItem === index ? null : index)
                }
              />
            </>
          ))
        }
      </ul>
    </nav>
  );
}

export default Navigation;