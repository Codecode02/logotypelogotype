// import { loadEnv } from 'vite';
import './App.scss'
import logo from "./assets/images/logo.png";
import "./assets/icons/style.css";
import Navigation from './components/Navigation';
import SearchPopup from './components/SearchPopup';
import { useEffect, useMemo, useRef, useState } from 'react';
import HiddenMenu from './components/HiddenMenu';
import Divider from './components/Divider';
import CartPopup from './components/cartPopup';


function App() {

  const [query, setQuery] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [news, setNews] = useState([]);
  const [isHiddenMenuOpen, setHiddenMenuOpen] = useState(false);
  const [isCartPopupOpen, setCartPopupOpen] = useState(false);
  const [selectedCart, setSelectedCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hideNav, setHideNav] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 200 && currentScroll > lastScroll.current) {
        setHideNav(true);
      } else if (currentScroll < lastScroll.current) {
        setHideNav(false);
      }

      lastScroll.current = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth > 1024 && isHiddenMenuOpen) {
      setHiddenMenuOpen(false);
      document.body.classList.remove("popup-open");
    }
  };

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, [isHiddenMenuOpen]);


  console.log("saya", selectedCart);
  const navMenu = [
    {
      label: "demos",
      children: [
        {
          label: "demos header",
          link: "/demos"
        },
        {
          label: "demos items",
          link: "/demos-item"
        }
      ]
    },
    {
      label: "post",
      children: [
        {
          label: "post header",
          children: [
            {
              label: "posts",
              link: "/posts"
            }
          ]
        },
        {
          label: "post layout",
          children: [
            {
              label: "layout",
              link: "/layout"
            }
          ]
        },
        {
          label: "share buttons",
          children: [
            {
              label: "buttons",
              link: "/buttons"
            }
          ]
        },
        {
          label: "gallery post",
          children: [
            {
              label: "gallery",
              link: "/gallery"
            }
          ]
        },
        {
          label: "video post",
          children: [
            {
              label: "video",
              link: "/video"
            }
          ]
        }
      ]
    },
    {
      label: "features",
      children: [
        {
          label: "features header",
          link: "/features"
        },
        {
          label: "features layout",
          link: "/features-layout"
        },
      ]
    },
    {
      label: "categories",
      children: [
        {
          label: "categories header",
          link: "/categories"
        },
        {
          label: "categories layout",
          link: "/categories-layout"
        },
      ]
    },
    {
      label: "shop",
      children: [
        {
          label: "post header",
          children: [
            {
              label: "posts",
              link: "/posts"
            }
          ]
        },
        {
          label: "post layout",
          children: [
            {
              label: "layout",
              link: "/layout"
            }
          ]
        },
        {
          label: "share buttons",
          children: [
            {
              label: "buttons",
              link: "/buttons"
            }
          ]
        },
        {
          label: "gallery post",
          children: [
            {
              label: "gallery",
              link: "/gallery"
            },
            {
              label: "gallery-layout",
              link: "/gallery-layout"
            },
          ]
        },
        {
          label: "video post",
          children: [
            {
              label: "video",
              link: "/video"
            }
          ]
        }
      ]
    },
    {
      label: "buy now",
      link: "/buy"
    },
  ];


  const siteContent = [
    {
      id: 1,
      image: "info-img",
      category: "Lifestyle",
      title: "Eat Right For Your Exercise Regime",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 2,
      image: "info-img",
      category: "Lifestyle",
      title: "The Look: Perfect Balance",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 3,
      image: "info-img",
      category: "Style",
      title: "Fun Things to Do in Rome",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 4,
      image: "info-img",
      category: "Style",
      title: "24 Colorful Ceilings That Add Unexpected Contrast to Any Room",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 5,
      image: "info-img",
      category: "Lifestyle",
      title: "9 New Songs to Heat Up Your Fall Playlist",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 6,
      image: "info-img",
      category: "Events",
      title: "What You Need on Your Bedside Table",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 7,
      image: "info-img",
      category: "Travel",
      title: "When Two Wheels Are Better Than Four",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 8,
      image: "info-img",
      category: "Travel",
      title: "26 Living Room Ideas from the Homes of Top Designers",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    },
    {
      id: 9,
      image: "info-img",
      category: "Music",
      title: "What Makes Your City’s Style Unique",
      author: "Nick Bove",
      date: "April 8, 2018",
      views: "3K",
      excerpt:
        "Structured gripped tape invisible moulded cups for sauppor firm hold strong powermesh front liner sport detail. Warmth comfort hangs loosely from the body large pocket at the front full button…"
    }
  ];

  useEffect(() => {
    fetch("https://cloud.codesupply.co/endpoint/react/data.json")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setNews(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.log(err);
        setIsLoading(false);
      })
  }, [])


  function openSearchPopup() {
    setIsSearchOpen(!isSearchOpen);
    document.body.classList.add("popup-open")
  }



  function closeSearchPopup() {
    setIsSearchOpen(!isSearchOpen);
    document.body.classList.remove("popup-open")
  }

  function openHiddenPopup() {
    setHiddenMenuOpen(!isHiddenMenuOpen);
    document.body.classList.add("popup-open")
  }

  function closeHiddenPopup() {
    setHiddenMenuOpen(!isHiddenMenuOpen);
    document.body.classList.remove("popup-open")
  }


  function handleHidMenuClosed(){
    closeHiddenPopup();
  }

  function openCartPopup() {
    setCartPopupOpen(!isCartPopupOpen);
    document.body.classList.add("popup-open")
  }

  function closeCartPopup() {
    setCartPopupOpen(!isCartPopupOpen);
    setSelectedCart({});
    document.body.classList.remove("popup-open")
  }

  function selectedCartFunc(item) {
    setSelectedCart(item);
    openCartPopup();
  }

  function applySearch() {
    setQuery(inputValue);
    setInputValue("");
    closeSearchPopup();
  }


  const searchOutputResult = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return news;
    return (
      news.filter(item => (
        item.title.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.tags.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q) ||
        item.views.toLowerCase().includes(q)
      ))
    )
  }, [query, news]);


  return (
    <>
      <header className='header' id="header">
        <div className='header-top'>
          <div className='burger-holder'>
            <button type='button' className='burger-btn' onClick={openHiddenPopup}>
              <i className="icon-burger burger-icon"></i>
            </button>
          </div>
          <a href='/' className='logo-holder'>
            <img src={logo} alt='logo' className='logo' />
          </a>
          <div className='header-search'>
            <button type='button' onClick={openSearchPopup} className='search-popup-open-btn'>
              <i className="icon-loop loop-icon-search-open"></i>
            </button>

            {
              isSearchOpen && (
                <SearchPopup closeFunc={closeSearchPopup} inputValue={inputValue} setInputValue={setInputValue} applySearch={applySearch} />
              )
            }

          </div>
        </div>
        <Divider orientation='horizontal' margin="0" color='#E9E9E9' />


        {
          <HiddenMenu navMenu={navMenu} closeHidMenu={handleHidMenuClosed} isHiddenMenuOpen={isHiddenMenuOpen}/>
        }
      </header>
      <div className={`header-bottom ${hideNav ? "hide" : ""}`}>
        <Navigation navMenu={navMenu} />
        <Divider orientation='horizontal' margin='0' color='#E9E9E9' />
      </div>
      <main className='main' id="main">
        <div className='info-articles'>
          {
            isLoading ? (
              <p className='cart-loading-text'>Loading...</p>
            ) : searchOutputResult.length === 0 ? (
              <p className='cart-empty-text'>No results found</p>
            ) : (searchOutputResult.map((item, index) => {
              const date = new Date(item.date);
              const datetimeAttr = date.toISOString().split("T")[0];
              const displayDate = date.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              });
              return (
                <>
                  <a href="#" className='article-link' key={index} onClick={() => selectedCartFunc(item)}>
                    <article  className='article'>
                      <picture className='article-picture'>
                        <source media="(max-width:1024px)" srcSet={item.img} type='image/jpeg' />
                        <img src={item.img_2x} alt="info-img" className='article-info-image' />
                      </picture>
                      <p className='article-tag'>{item.tags}</p>
                      <h2 className='articlle-title'>{item.title}</h2>
                      <div className='author-and-date-views'>
                        <span className='author'>{item.autor}</span>
                        <time className='date' dateTime={datetimeAttr}>{item.date}</time>
                        <span className='views'>{item.views} views</span>
                      </div>
                      <p className='article-text'>{item.text}</p>
                    </article>
                  </a>
                </>
              )
            }
            )
            )
          }
        </div >
        {
          isCartPopupOpen && (
            <CartPopup cart={selectedCart} closeCartPopup={closeCartPopup} />
          )
        }
      </main >
    </>
  )
}

export default App
