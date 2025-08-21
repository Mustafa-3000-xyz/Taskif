import { motion } from 'framer-motion'
import { useState } from 'react';
import styled from 'styled-components'
import { editingMission } from '../../db/db_To_Do_List';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../../db/db_Notes_List';
// ============================================ //
export default function Input_Box({ type, obj, arr, setIsHiddenInpBox, setInputBox_List, title }) {
    let [textInp, setTextInp] = useState("");
    let navigate = useNavigate();


    function add() {
        switch (type) {
            case "mission":
                let mission_List = obj.mission_List;
                let objCopy = { ...obj };
                let mission_ListCopy = [...objCopy.mission_List];


                let idObj = mission_List.length > 0 ?
                    Math.max(...mission_List.map(ele => ele.id)) + 1 : 1;

                let objMission = {
                    id: idObj,
                    linkGo: objCopy.linkGo,
                    ref: "mission",
                    title: textInp,
                    isComplete: false
                }


                mission_ListCopy.push(objMission);
                objCopy.mission_List = mission_ListCopy;

                if (textInp.trim() != "") {
                    editingMission(objCopy);
                    navigate(location.pathname);
                    setTextInp("");
                    setIsHiddenInpBox(true);
                }
                break;

            case "notesListAtom":
                let idNote = arr.length > 0 ?
                    Math.max(...arr.map(ele => ele.id)) + 1 : 1;

                let objNote = {
                    id: idNote,
                    title: textInp,
                    content: "",
                    linkGo: "/notes_page",
                    ref: "note",
                }

                if (textInp != "") {
                    addNote(objNote)
                    navigate(location.pathname);
                    setTextInp("");
                    setIsHiddenInpBox(true);
                }
                break;
        }
    }

    function add_Using_Enter(e) {
        if (e.key == "Enter") {
            add();
        }
    }


    function cancel() {
        setIsHiddenInpBox(true);
        setInputBox_List([]);
    }




    return <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
    >
        <Styled>
            <input
                value={textInp}
                onChange={(e) => setTextInp(e.target.value)}
                onKeyDown={add_Using_Enter}
                className='p-2 fs-5 fw-medium'
                type="text"
                placeholder={title}
            />

            <div className='text-center mt-2'>
                <i onClick={cancel} className="fa-solid fa-xmark text-danger fs-4 cursor-pointer  mx-2"></i>
                <i onClick={add} className="fa-solid fa-check text-success fs-4 cursor-pointer mx-2"></i>
            </div>
        </Styled>
    </motion.div>
}




let Styled = styled.div`
    background-color: black;
    padding: 12px;
    border-radius: 5px;
    
    
    input{
        width: 100%;
        background-color: transparent;
        text-align: center;
        border: none;
        color: white;
        &:focus{
            outline: none;
        }
    }
`;