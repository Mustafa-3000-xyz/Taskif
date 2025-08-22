import { useRecoilState } from "recoil"
import To_Do_List_Atom from "../../Atoms/To_Do_List_Atom";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import styled from "styled-components";
import Goals_List_Atom from "../../Atoms/Goals_List_Atom";
// ============================================ //
export default function Bar_Info({ setIsHiddenMenu }) {
    let toDoListAtom = useRecoilState(To_Do_List_Atom)[0];
    let goalsListAtom = useRecoilState(Goals_List_Atom)[0];
    let takeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[0];

    let resultTakeNamePagesAtom = takeNamePagesAtom.includes("/") == true ? "Mission" : takeNamePagesAtom;

    function show_Menu() {
        setIsHiddenMenu(true);
    }

    return <Styled style={{ backgroundColor: "#f7f7f7" }} className="d-flex px-2 justify-content-between align-items-center py-1">
        <div className=" d-flex gap-2 align-items-center">
            <i id="menuBar" onClick={show_Menu} className="fa-solid fa-bars-staggered fs-4 cursor-pointer text-black"></i>

            <div className=" d-flex align-items-center">
                <h1 className="m-0 text-black">{resultTakeNamePagesAtom}</h1>
                <img style={{ width: 50, height: 50 }} src="/palestine.png" alt="" />
            </div>
        </div>

        <div className="d-flex flex-column flex-lg-row flex-md-row flex-sm-row justify-content-center align-items-center">
            <span className="fw-medium text-danger ">To Do List : {toDoListAtom.length}</span>
            <span id="slash" className=" slash text-black mx-2"> / </span>
            <span className="fw-medium text-secondary">Goals : {goalsListAtom.length}</span>
        </div>
    </Styled>

}

let Styled = styled.div`
    #menuBar{
        margin-top: 6px;
        display: none;
    }


    @media screen and (max-width: 700px){
        #menuBar{
            display: flex;
        }
    }

    @media screen and (max-width: 575px) {
        #slash{
            display: none;
        }
    }
`