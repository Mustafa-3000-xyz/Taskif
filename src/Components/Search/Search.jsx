import { useState } from "react"
import { useRecoilState } from "recoil";
import To_Do_List_Atom from "../../Atoms/To_Do_List_Atom";
import Goals_List_Atom from "../../Atoms/Goals_List_Atom";
import Notes_List_Atom from "../../Atoms/Notes_List_Atom";
import Search_Result_Atom from "../../Atoms/Search_Result_Atom";
import { useNavigate } from "react-router-dom";
// ============================================ //
export default function Search() {
    let [textInp, setTextInp] = useState("");
    let navigate = useNavigate();

    let setSearchResultAtom = useRecoilState(Search_Result_Atom)[1];
    let toDoListAtom = useRecoilState(To_Do_List_Atom)[0];
    let goalsListAtom = useRecoilState(Goals_List_Atom)[0];
    let notesListAtom = useRecoilState(Notes_List_Atom)[0];


    function btn_Search() {
        if (textInp != "") {
            let arr = [];

            for (let i = 0; i < toDoListAtom.length; i++) {
                if (toDoListAtom[i].dayName.includes(textInp) || toDoListAtom[i].date.includes(textInp)) {
                    let obj = {
                        ref: toDoListAtom[i].ref,
                        linkGo: toDoListAtom[i].linkGo,
                        title: [toDoListAtom[i].date, toDoListAtom[i].dayName]
                    }

                    arr.push(obj);
                }

                for (let j = 0; j < toDoListAtom[i].mission_List.length; j++) {
                    let mission_List = toDoListAtom[i].mission_List[j];

                    if (mission_List.title.includes(textInp)) {
                        let obj = {
                            ref: mission_List.ref,
                            linkGo: mission_List.linkGo,
                            title: mission_List.title
                        }

                        arr.push(obj);
                    }
                }
            }

            for (let i = 0; i < goalsListAtom.length; i++) {
                if (goalsListAtom[i].title.includes(textInp)) {
                    let obj = {
                        ref: goalsListAtom[i].ref,
                        linkGo: goalsListAtom[i].linkGo,
                        title: goalsListAtom[i].title
                    }

                    arr.push(obj);
                }
            }


            for (let i = 0; i < notesListAtom.length; i++) {
                if (notesListAtom[i].title.includes(textInp) || notesListAtom[i].content.includes(textInp)) {
                    let obj = {
                        ref: notesListAtom[i].ref,
                        linkGo: notesListAtom[i].linkGo,
                        title: [notesListAtom[i].title, " ", notesListAtom[i].content]
                    }

                    arr.push(obj);
                }
            }


            setSearchResultAtom(arr);
            navigate("/result_search_page");
        }
    }

    function turn_Inp_By_Enter(e) {
        if (e.key == "Enter") {
            btn_Search();
        }
    }


    return <div className="  d-flex justify-content-center bg-black p-3 mt-2 rounded-2">
        <div className="w-100">
            <div className="mb-2">
                <input onKeyDown={turn_Inp_By_Enter} onChange={(e) => setTextInp(e.target.value)} className="fs-5 text-light bg-transparent border-0 w-100 remove-outline-focus-input" type="text" placeholder="Search" />
            </div>

            <div className="d-flex justify-content-between align-items-center mx-1">
                <div>
                    <button className="btn btn-success m-1">Search</button>
                    <button disabled className="btn btn-secondary m-1">Ask <i className="fa-solid fa-right-long"></i> soon</button>
                    <button disabled className=" btn btn-secondary m-1">Create <i className="fa-solid fa-right-long"></i> soon</button>
                </div>

                <button disabled={textInp != "" ? false : true} onClick={btn_Search} className="btn btn-outline-light py-2">
                    <i className="fa-solid fa-chevron-up"></i>
                </button>
            </div>
        </div>
    </div>
}