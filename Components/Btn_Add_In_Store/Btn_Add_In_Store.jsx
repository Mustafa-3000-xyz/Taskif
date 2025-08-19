import styled from "styled-components";
import generate_Id from "../../src/generate_Id";
import { useNavigate } from "react-router-dom";
// ============================================ //
export default function Btn_Add_In_Store({ type, arr, method, title, btnWidth, btnHeight }) {
  let navigate = useNavigate();


  function date() {
    let lastObj = arr[arr.length - 1];


    if (lastObj != undefined) {
      let [dd, mm, yy] = lastObj.date.split("/");
      let setDate = new Date(yy, mm - 1, Number(dd) + 1);

      let theDate = `${setDate.getDate()} / ${setDate.getMonth() + 1} / ${setDate.getFullYear()}`;
      let theDay = setDate.toLocaleDateString("en-US", { weekday: "long" });

      return [theDate, theDay];

    } else {
      let newDate = new Date();

      let theDate = `${newDate.getDate()} / ${newDate.getMonth() + 1} / ${newDate.getFullYear()}`;
      let theDay = newDate.toLocaleDateString("en-US", { weekday: "long" });
      return [theDate, theDay];
    }
  }


  function add() {
    let idObj = arr.length > 0 ? 
      Math.max( ...arr.map(ele => ele.id) ) + 1: 1 ;


    switch (type) {
      case "toDoListAtom":
        let generate = generate_Id("toDoList");

        let missionMain = {
          id: idObj,
          link: generate,
          ref: "main mission",
          linkGo: `/show_mission_page/${generate}`,
          dayName: date()[1],
          date: date()[0],
          missionsComplete: 0,
          mission_List: [],
        }
        method(missionMain);
      break;

      case "goalsListAtom": 
        let goalObj = {
          id: idObj,
          ref: "goal",
          linkGo: "/goals_page",
          title: "",
        }

        method(goalObj);
      break;
    }

    navigate(window.location.pathname);
  }


  return <div style={{ width: btnWidth, height: arr.length > 0 && btnHeight }}>
    <StyledWrapper>
      <button onClick={add}>
        {title}
      </button>
    </StyledWrapper>
  </div>
}






let StyledWrapper = styled.div`
    &{
        width: 100%;
        height: 100%;
    }

  button {
    --bg: green;
    --text-color: #fff;
    position: relative;
    width: 100%;
    height: 100%;
    border: none;
    background: var(--bg);
    color: var(--text-color);
    padding: 1em;
    font-weight: bold;
    text-transform: uppercase;
    transition: 0.2s;
    border-radius: 5px;
    opacity: 0.8;
    letter-spacing: 1px;
    box-shadow:  0px 7px 2px, #000 0px 8px 5px;
  }

  button:hover {
    opacity: 1;
  }

  button:active {
    top: 4px;
    box-shadow: #00ca00 0px 3px 2px,#000 0px 3px 5px;
}`;