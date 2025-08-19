import { useEffect, useState } from "react";
import Btn_Add_Input_Box from "../../Components/Btn_Add_Input_Box/Btn_Add_Input_Box";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
import Img_And_Title from "../../Components/Img_And_Title/Img_And_Title";
import { useRecoilState } from "recoil";
import Notes_List_Atom from "../../Atoms/Notes_List_Atom";
import Input_Box from "../../Components/Input_Box/Input_Box";
import The_Note from "../../Components/The_Note/The_Note";
import Btn_Clear from "../../Components/Btn_Clear/Btn_Clear";
import { deleteAllNotes, editingNote } from "../../db/db_Notes_List";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";
import { DndContext } from "@dnd-kit/core";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
// ============================================ //
export default function Notes_Page() {
    let [notesListAtom, setNotesListAtom] = useRecoilState(Notes_List_Atom);
    let [inputBox_List, setInputBox_List] = useState([]);
    let [isHiddenInpBox, setIsHiddenInpBox] = useState(false);
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];
    let [isDrop, setIsDrop] = useState(0);

    let dragAndDrop = useRecoilState(User_Items_Atom)[0].find(ele => ele.itemName == "tools")
        .itemValue.find(ele => ele.toolName == "Drag And Drop");

    function handleDrop(event) {
        let { active, over } = event;

        if (over && active.id != over.id) {
            setNotesListAtom(function (prev) {
                const eleActive = prev.findIndex((t) => t.id === active.id);
                const eleOver = prev.findIndex((t) => t.id === over.id);
                let result = arrayMove(prev, eleActive, eleOver);

                result = result.map(function (ele, i) {
                    return {
                        ...ele,
                        order: i
                    }
                })

                setIsDrop(prev => prev + 1);
                return result;
            });
        }
    }

    useEffect(function () {
        setTakeNamePagesAtom("Notes")
    }, []);

    useEffect(() => {
        if (isDrop == 0) return;

        notesListAtom.forEach(ele => {
            editingNote(ele);
        });

    }, [notesListAtom]);


    return <section>
        {
            inputBox_List.length > 0 || notesListAtom.length > 0 ?
                <>
                    {
                        notesListAtom.length > 0 &&
                        <div className=" text-end mt-3 mx-2">
                            <Btn_Clear method={deleteAllNotes} title={"Do You Want Clear All Notes"} type={{ name: "notes", tool: setInputBox_List }} />
                        </div>
                    }


                    <div className=" d-flex flex-wrap align-items-center justify-content-center gap-3 my-4">
                        {
                            dragAndDrop != undefined && dragAndDrop.isActive == true ?
                                <DndContext onDragEnd={handleDrop}>
                                    <SortableContext items={notesListAtom}>
                                        {
                                            notesListAtom.map(ele => <The_Note note={ele} id={ele.id} setInputBox_List={setInputBox_List} key={ele.id} />)
                                        }
                                    </SortableContext>
                                </DndContext>
                                : <SortableContext items={notesListAtom}>
                                    {
                                        notesListAtom.map(ele => <The_Note note={ele} id={ele.id} setInputBox_List={setInputBox_List} key={ele.id} />)
                                    }
                                </SortableContext>
                        }
                    </div>

                    <div className="mt-2 px-2">
                        {
                            isHiddenInpBox != true &&
                            inputBox_List.map(ele => <Input_Box type={"notesListAtom"} arr={notesListAtom} setIsHiddenInpBox={setIsHiddenInpBox} setInputBox_List={setInputBox_List} title={"Write The Note Name"} key={ele} />)
                        }
                    </div>

                    <hr />

                    <div className="w-100 d-flex flex-column align-items-center gap-4 px-3">
                        <Btn_Add_Input_Box setInputBox_List={setInputBox_List} setIsHiddenInpBox={setIsHiddenInpBox} title={"Add Note"} />
                        <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"} />
                    </div>
                </>
                : <>
                    <div className="w-100 d-flex flex-column align-items-center gap-4 px-3">
                        <Img_And_Title imgWidth={600} title={"You Don't Have Any Notes"} imgSrc={"Not found in to do list.svg"} />
                        <Btn_Add_Input_Box setInputBox_List={setInputBox_List} setIsHiddenInpBox={setIsHiddenInpBox} title={"Add Note"} />
                        <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"} />
                    </div>
                </>
        }

    </section>
}