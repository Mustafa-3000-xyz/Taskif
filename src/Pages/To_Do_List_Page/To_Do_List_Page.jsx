import { Helmet } from "react-helmet";
import Img_And_Title from "../../Components/Img_And_Title/Img_And_Title";
import { useRecoilState } from "recoil";
import To_Do_List_Atom from "../../Atoms/To_Do_List_Atom";
import Btn_Add_In_Store from "../../Components/Btn_Add_In_Store/Btn_Add_In_Store";
import { addMission, deleteAllMission } from "../../db/db_To_Do_List"
import The_Mission_Main from "../../Components/The_Mission_Main/The_Mission_Main";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
import Btn_Clear from "../../Components/Btn_Clear/Btn_Clear";
import Btn_Formatting from "../../Components/Btn_Formatting/Btn_Formatting";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import { useEffect } from "react";
// ============================================ //
export default function To_Do_List_Page() {
  let toDoListAtom = useRecoilState(To_Do_List_Atom)[0];
  let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];

  useEffect(function(){
    setTakeNamePagesAtom("To Do List");
  } , []);

  return <section>
    <Helmet>
      <title>To Do List</title>
    </Helmet>

    {
      toDoListAtom.length == 0 ?
        <div className="w-100 d-flex flex-column align-items-center gap-4">
          <Img_And_Title imgWidth={600} title={"You Don't Have Any Missions"} imgSrc={"Not found in to do list.svg"} />
          <Btn_Add_In_Store type={"toDoListAtom"} arr={toDoListAtom} method={addMission} title={"Add New Mission"} btnWidth={"80%"} btnHeight={"60px"} />
          <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"}/>
        </div>
        : <div className=" p-3 ">
          <div className="mb-3 text-end d-flex gap-3 justify-content-end">
            <Btn_Formatting toDoListAtom={toDoListAtom}/>
            <Btn_Clear method={deleteAllMission} title={"Do You Want Remove All Main Missions ?!"} type={{name: "toDoList" , tool: null}}/>
          </div>

          <div className="d-flex gap-4 flex-wrap justify-content-center">
            {
              toDoListAtom.map(ele => <The_Mission_Main mission={ele} key={ele.id} />)
            }
            <Btn_Add_In_Store type={"toDoListAtom"} arr={toDoListAtom} method={addMission} title={"+"} btnWidth={"150px"} btnHeight={"150px"} />
          </div>

          <div className=" mt-4 d-flex justify-content-center">
            <Btn_Back URL="/" widthBtn={"90%"} heightBtn={"50px"}/>
          </div>
        </div>
    }
  </section>
}