import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components"
import Explain from "../Explain/Explain";
import { AnimatePresence } from "framer-motion";
// ============================================ //
export default function Menu({ isHiddenMenu }) {
    let [isExplain, setIsExplain] = useState(false);


    function handle_Explain() {
        setIsExplain(true);
    }




    return <>
        <StyleMenu style={{ transform: isHiddenMenu && "translateX(0)" }} className="h-vh d-flex flex-column justify-content-between flex-shrink-0 p-2 transition-5s">
            <div>
                <Link to={"/"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-house fs-3"></i>
                        <p className=" m-0 fs-3 w-100 text-center item-title">Home</p>
                    </div>
                </Link>

                <Link to={"/store_page"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-store fs-3"></i>
                        <p className=" m-0 fs-3 w-100 text-center item-title">Store</p>
                    </div>
                </Link>

                <Link to={"/settings_page"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-gear fs-3"></i>
                        <p className="m-0 fs-3 w-100 text-center item-title">Settings</p>
                    </div>
                </Link>

                <hr className=" text-black"/>

                <Link to={"/notes_page"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-file-circle-check fs-3"></i>
                        <p className="m-0 fs-3 w-100 text-center item-title">Notes</p>
                    </div>
                </Link>

                <Link to={"/goals_page"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-bullseye fs-3"></i>
                        <p className="m-0 fs-3 w-100 text-center item-title">Goals</p>
                    </div>
                </Link>

                <Link to={"/to_do_list_page"} className="text-decoration-none text-black">
                    <div className="d-flex align-items-center cursor-pointer mb-2 p-2 rounded-1 transition-5s item">
                        <i className="fa-solid fa-list fs-3"></i>
                        <p className=" m-0 fs-3 w-100 text-center item-title">To Do List</p>
                    </div>
                </Link>
            </div>

            <div className="d-flex bar-info">
                <div className="d-flex align-items-center gap-2 social-box w-100">
                    <a target="_blank" href="https://t.me/FoxJs705">
                        <i className="fa-brands fa-telegram text-black fs-3"></i>
                    </a>

                    <a target="_blank" href="https://www.facebook.com/profile.php?id=61578008518762">
                        <i className="fa-brands fa-facebook text-black fs-3"></i>
                    </a>
                </div>

                <i onClick={handle_Explain} className="fa-solid fa-circle-question fs-3 cursor-pointer info-icon"></i>
            </div>
        </StyleMenu>

        {
            isHiddenMenu&& <StyleCover/>
        }

        <AnimatePresence>
            {isExplain && <Explain setIsExplain={setIsExplain} />}
        </AnimatePresence>
    </>
}



let StyleMenu = styled.nav`
    @media screen and (min-width: 701px){
        width: 70px;
        background-color: #f7f7f7;
        position: sticky;
        top: 0;

        .item-title , .info-icon{
            display: none;
        }
        .social-box{
            flex-direction: column;
        }

        &:hover{
            width: 300px;
            .item-title , .info-icon{
                display: block;
            }
            .social-box{
                flex-direction: row;
            }
        }

        .item:hover{
            background-color: black;
            color: white;
        }
    }

    @media screen and (max-width: 700px){
        &{
            width: 250px;
            background-color: #f7f7f7;
            position: fixed;
            z-index: 22;
            transform: translateX(-100%);
        }

        .item:hover{
            background-color: black;
            color: white;
        }
        
        .bar-info{
            margin-bottom: 40px;
        }
    }
`;

let StyleCover = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: #00000083;
    z-index: 1;
`