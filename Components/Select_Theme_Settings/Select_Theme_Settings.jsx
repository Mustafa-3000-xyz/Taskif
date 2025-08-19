import { useEffect, useRef, useState } from "react";
import $ from "jquery";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
import { useRecoilState } from "recoil";
// ============================================ //
export default function Select_Theme_Settings() {
    let [userItemsAtom, setUserItemsAtom] = useRecoilState(User_Items_Atom);
    let themes_List = userItemsAtom.find(ele => ele.itemName == "themes");
    let [isThemesHidden, setIsThemesHidden] = useState(true);
    let [getThemeNameActive, setGetThemeNameActive] = useState("");

    let arrowRef = useRef();
    let themesBoxRef = useRef();


    function show_Themes() {
        if (isThemesHidden == true) {
            arrowRef.current.style.transform = "rotate(0deg)";
            setIsThemesHidden(false);
        } else {
            arrowRef.current.style.transform = "rotate(180deg)";
            setIsThemesHidden(true);
        }

        $(themesBoxRef.current).slideToggle(150).css({ display: "flex" });
    }

    function select_Theme(theTheme) {
        let arr = [];
        let theThemeCopy = { ...theTheme, isActive: true };

        themes_List.itemValue.forEach(ele => {
            if (ele.themeName != theTheme.themeName) {
                let eleCopy = { ...ele };

                eleCopy.isActive = false;
                arr.push(eleCopy);
            }
        });
        
        arr.push(theThemeCopy);

        let themes_ListCopy = { ...themes_List, itemValue: arr };
        let result = userItemsAtom.filter(ele => ele.itemName != "themes");

        result.push(themes_ListCopy);
        setUserItemsAtom(result);

        $(themesBoxRef.current).slideUp(150);
        setIsThemesHidden(true);
        arrowRef.current.style.transform = "rotate(180deg)";

    }


    useEffect(function () {
        themes_List.itemValue.forEach(ele => {
            if (ele.isActive == true) {
                setGetThemeNameActive(ele.themeName);
            }
        });
    }, [themes_List]);



    return <div className=" bg-black p-3 rounded-2 text-light d-flex justify-content-between align-items-center">
        <h3 className=" m-0">Select theme</h3>

        <div className="position-relative">
            <div onClick={show_Themes} className="bg-white text-black text-center p-2 rounded-top-2 position-relative cursor-pointer" style={{ width: "200px" }}>
                <span className="fw-medium fs-5">{getThemeNameActive}</span>
                <i ref={arrowRef} className="fa-solid fa-angle-down position-absolute end-0 me-2 mt-2 transition-3s" style={{ transform: "rotate(180deg)" }}></i>
            </div>

            <div ref={themesBoxRef} className="position-absolute bg-white w-100 flex-column p-2 rounded-bottom-2 gap-2" style={{ boxShadow: "2px 2px 10px black", display: "none" }}>
                {
                    themes_List.itemValue.map((ele, i) => <button onClick={() => select_Theme(ele)} key={i} className=" btn btn-outline-secondary fw-medium">
                        {ele.themeName}
                    </button>)
                }
            </div >
        </div>
    </div>
}