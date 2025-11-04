// import { useEffect, useState } from "react";
// import "./style.scss";
// import Divider from "../Divider";

// function SearchPopup({ closeFunc, query, setQuery, getSearchResults }) {

//     const [results, setResults] = useState([]);


//     useEffect(() => {
//         setResults(getSearchResults(query));
//     }, [query]);


//     const handleClickResult = (item) => {
//         const el = document.getElementById(item.targetId);
//         if (el) {
//             el.scrollIntoView({ behavior: "smooth" });
//         }

//         closeFunc();
//         setResults([]);
//         setQuery("");
//     };


//     return (
//         <div className='popup-overlay' onClick={closeFunc}>
//             <div className='search-popup' onClick={(e) => e.stopPropagation()}>
//                 <button type="button" className="popup-close-btn" onClick={closeFunc}>
//                     <i className="icon-close  popup-close-icon"></i>
//                 </button>
//                 <Divider margin="0 0 2rem 0" color="#E9E9E9" />
//                 <div className="search-popup-content">
//                     <input type="search" className='search-input' name="search input" placeholder="search..." onChange={(e) => setQuery(e.target.value)} />
//                     <button type='button' className="input-inner-search-btn">
//                         <i class="icon-loop loop-icon-search-inner"></i>
//                     </button>
//                 </div>
//                 <div className="search-result">
//                     {
//                         results.map((item, index) => (
//                             <div key={index} onClick={() => handleClickResult(item)} className="result-item">{item.text}</div>
//                         ))
//                     }
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SearchPopup;



import { useEffect, useState } from "react";
import "./style.scss";
import Divider from "../Divider";

function SearchPopup({ closeFunc, inputValue,setInputValue,applySearch}) {

    return (
        <div className='popup-overlay' onClick={closeFunc}>
            <div className='search-popup' onClick={(e) => e.stopPropagation()}>
                <button type="button" className="popup-close-btn" onClick={closeFunc}>
                    <i className="icon-close  popup-close-icon"></i>
                </button>
                <Divider margin="0 0 2rem 0" color="#E9E9E9" />
                <div className="search-popup-content">
                    <input type="search" className='search-input' name="search input" placeholder="search..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} 
                    onKeyDown={(e)=>{
                        if(e.key==="Enter"){
                            e.preventDefault();
                            applySearch();
                        }
                    }}
                    />
                    <button type='button' className="input-inner-search-btn" onClick={applySearch}>
                        <i class="icon-loop loop-icon-search-inner"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SearchPopup;