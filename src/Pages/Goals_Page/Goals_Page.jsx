import { useRecoilState } from "recoil"
import Goals_List_Atom from "../../Atoms/Goals_List_Atom"
import Img_And_Title from "../../Components/Img_And_Title/Img_And_Title";
import Btn_Add_In_Store from "../../Components/Btn_Add_In_Store/Btn_Add_In_Store";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
import { addGoal, deleteAllGoals, editingGoal } from "../../db/db_Goals_List";
import Btn_Clear from "../../Components/Btn_Clear/Btn_Clear";
import The_Goal from "../../Components/The_Goal/The_Goal";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import { useEffect, useState } from "react";
import { DndContext } from "@dnd-kit/core";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
// ============================================ //
export default function Goals_Page() {
    let [goalsListAtom, setGoalsListAtom] = useRecoilState(Goals_List_Atom);
    let [isDrop, setIsDrop] = useState(0);
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];

    let userItemsAtom = useRecoilState(User_Items_Atom)[0].find(ele => ele.itemName == "tools")
        .itemValue.find(ele => ele.toolName == "Drag And Drop");


    function handleDrop(event) {
        let { active, over } = event;

        if (over && active.id != over.id) {
            setGoalsListAtom(function (prev) {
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
        setTakeNamePagesAtom("Goals");
    }, []);

    useEffect(() => {
        if (isDrop === 0) return;

        goalsListAtom.forEach(ele => {
            editingGoal(ele);
        });

    }, [goalsListAtom]);

    return <section>
        {
            goalsListAtom.length == 0 ?
                <div className="w-100 d-flex flex-column align-items-center gap-4">
                    <Img_And_Title imgWidth={600} title={"You Don't Have Any Goals"} imgSrc={"Not found in Goal.svg"} />
                    <Btn_Add_In_Store type={"goalsListAtom"} arr={goalsListAtom} method={addGoal} title={"Add New Goal"} btnWidth={"80%"} btnHeight={"60px"} />
                    <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"} />
                </div>
                : <div className="p-3 ">
                    <div className=" mb-3 text-end">
                        <Btn_Clear method={deleteAllGoals} title={"Do You Want Remove All Goals ?!"} />
                    </div>

                    <div className="d-flex gap-4 flex-wrap justify-content-center">
                        {
                            userItemsAtom != undefined && userItemsAtom.isActive == true ?
                                <DndContext onDragEnd={handleDrop}>
                                    <SortableContext items={goalsListAtom}>
                                        {
                                            goalsListAtom.map(ele => <The_Goal id={ele.id} goal={ele} key={ele.id} />)
                                        }
                                    </SortableContext>
                                </DndContext>
                                : <SortableContext items={goalsListAtom}>
                                    {
                                        goalsListAtom.map(ele => <The_Goal id={ele.id} goal={ele} key={ele.id} />)
                                    }
                                </SortableContext>
                        }

                        <Btn_Add_In_Store type={"goalsListAtom"} arr={goalsListAtom} method={addGoal} title={"+"} btnWidth={"150px"} btnHeight={"150px"} />
                    </div>

                    <div className=" mt-4 d-flex justify-content-center">
                        <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"} />
                    </div>
                </div>
        }

    </section>
}