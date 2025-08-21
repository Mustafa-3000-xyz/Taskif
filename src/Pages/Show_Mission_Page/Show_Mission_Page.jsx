import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { useRecoilState } from "recoil";
import To_Do_List_Atom from "../../Atoms/To_Do_List_Atom";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
import Input_Box from "../../Components/Input_Box/Input_Box";
import Btn_Add_Input_Box from "../../Components/Btn_Add_Input_Box/Btn_Add_Input_Box";
import The_Mission from "../../Components/The_Mission/The_Mission";
import { editingMission } from "../../db/db_To_Do_List";
import Swal from "sweetalert2";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import { DndContext } from "@dnd-kit/core";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
// ============================================ //
export default function Show_Mission_Page() {
    let { id } = useParams();
    let [mainMission, setMainMission] = useState(null);
    let toDoListAtom = useRecoilState(To_Do_List_Atom)[0];
    let [inputBox_List, setInputBox_List] = useState([]);
    let [isHiddenInpBox, setIsHiddenInpBox] = useState(true);
    let navigate = useNavigate();
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];
    let [isDrop, setIsDrop] = useState(0);

    let dragAndDrop = useRecoilState(User_Items_Atom)[0].find(ele => ele.itemName == "tools")
        .itemValue.find(ele => ele.toolName == "Drag And Drop");


    function handleDrop(event) {
        let { active, over } = event;

        if (over && active.id != over.id) {
            setMainMission(prev => {
                if (!prev) return prev;

                let mission_List = [...prev.mission_List];
                const eleActive = mission_List.findIndex(t => t.id === active.id);
                const eleOver = mission_List.findIndex(t => t.id === over.id);

                let result = arrayMove(mission_List, eleActive, eleOver);
                let updated = { ...prev, mission_List: result };

                setIsDrop(x => x + 1);
                return updated;
            });
        }
    }

    function clear_All_Missions() {
        let missionCopy = { ...mainMission };
        missionCopy.mission_List = [];
        missionCopy.missionsComplete = 0;

        Swal.fire({
            icon: 'warning',
            title: 'Warrning',
            text: `Do You Want Clear All Missions ?!`,

            confirmButtonText: "Ok",
            cancelButtonText: "No",
            showCancelButton: true,

            confirmButtonColor: "red",
            cancelButtonColor: "#838383",
        }).then(function (check) {
            if (check.isConfirmed == true) {
                editingMission(missionCopy);
                navigate(location.pathname);
                setInputBox_List([]);
            }
        });
    }

    useEffect(function () {
        if (toDoListAtom.length != 0) {
            let result = toDoListAtom.find(ele => ele.link == id);

            if (result == undefined) return;
            
            setMainMission(result);
            setTakeNamePagesAtom(result.date);
        }
    }, [toDoListAtom]);

    useEffect(() => {
        if (isDrop == 0) return;

        editingMission(mainMission);
    }, [isDrop]);



    return <section>
        {
            mainMission != null ? <>
                <div style={{ backgroundColor: "#212529" }} className="p-3 rounded-bottom-1">
                    <div className="d-flex justify-content-between align-items-center text-light">
                        <h4 className="m-0">{mainMission.date}</h4>
                        <span className=" fw-medium fs-5">{mainMission.dayName}</span>
                    </div>

                    <h3 className=" m-0 text-center text-light">#{mainMission.id}</h3>
                </div>

                {
                    mainMission.mission_List.length > 0 || inputBox_List.length > 0 ?
                        <>
                            {
                                mainMission.mission_List.length > 0 ?
                                    <div className=" my-2 text-end px-2">
                                        <button onClick={clear_All_Missions} className=" px-4 btn btn-outline-danger">Clear All Missions</button>
                                    </div>
                                    : ""
                            }

                            <div className=" px-2 mt-2 d-flex flex-column gap-2">
                                {
                                    dragAndDrop != undefined && dragAndDrop.isActive == true ?
                                        <DndContext modifiers={[restrictToVerticalAxis]} onDragEnd={handleDrop}>
                                            <SortableContext items={mainMission.mission_List}>
                                                {
                                                    mainMission.mission_List.map((ele) => <The_Mission id={ele.id} mainMission={mainMission} myMission={ele} setInputBox_List={setInputBox_List} key={ele.id} />)
                                                }
                                            </SortableContext>
                                        </DndContext>
                                        : <SortableContext items={mainMission.mission_List}>
                                            {
                                                mainMission.mission_List.map((ele) => <The_Mission id={ele.id} mainMission={mainMission} myMission={ele} setInputBox_List={setInputBox_List} key={ele.id} />)
                                            }
                                        </SortableContext>
                                }
                            </div>

                            <div className="px-2">
                                {
                                    inputBox_List.map((ele, i) =>
                                        !isHiddenInpBox && <Input_Box
                                            type="mission"
                                            obj={mainMission}
                                            setIsHiddenInpBox={setIsHiddenInpBox}
                                            setInputBox_List={setInputBox_List}
                                            key={i}
                                            title={"Write The Mission Name"}
                                        />
                                    )
                                }
                            </div>
                        </> : <p className="text-center mt-3">Hello, Do You Want Add New Mission ?</p>
                }

                <hr />

                <div className=" d-flex flex-column align-items-center gap-4 px-3">
                    <Btn_Add_Input_Box setInputBox_List={setInputBox_List} setIsHiddenInpBox={setIsHiddenInpBox} title={"Add Mission"} />
                    <Btn_Back URL={"/to_do_list_page"} widthBtn={"80%"} />
                </div>
            </>
                : <p className="text-center mt-3">Hey Man, Are You Change The PathName ?!</p>
        }
    </section>
}