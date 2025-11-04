import "./style.scss";
import Divider from "../Divider";

function CartPopup({ cart, closeCartPopup }) {
  const date = new Date(cart.date);
  const datetimeAttr = date.toISOString().split("T")[0];
  const displayDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (

    <div className="cart-popup-overlay" onClick={closeCartPopup}>
      <div className="cart-popup" onClick={(e)=>e.stopPropagation()}>
        <button type="button" className="popup-close-btn" onClick={closeCartPopup}>
          <i className="icon-close  popup-close-icon"></i>
        </button>
        <Divider margin="0 0 2rem 0" color="#E9E9E9" />
        <div className="cart-popup-content">
          <article className='article'>
            <picture className='article-picture'>
              <source media="(max-width:1024px)" srcSet={cart.img} type='image/jpeg' />
              <img src={cart.img_2x} alt="info-img" className='article-info-image' />
            </picture>
            <p className='article-tag'>{cart.tags}</p>
            <h2 className='articlle-title'>{cart.title}</h2>
            <div className='author-and-date-views'>
              <span className='author'>{cart.autor}</span>
              <time className='date' dateTime={datetimeAttr}>{cart.date}</time>
              <span className='views'>{cart.views} views</span>
            </div>
            <p className='article-text'>{cart.text}</p>
          </article>
        </div>
      </div>
    </div>
  );
}

export default CartPopup;