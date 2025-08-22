import styled from "styled-components"
import { deleteGoal, editingGoal } from "../../db/db_Goals_List";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
import { useRecoilState } from "recoil";
import $ from "jquery";
import { useRef } from "react";
// ============================================ //
export default function The_Goal({ goal, id }) {
  let navigate = useNavigate();
  let goalContentRef = useRef();

  let { setNodeRef, attributes, listeners, transform, transition } = useSortable({ id });
  let dragAndDrop = useRecoilState(User_Items_Atom)[0].find(ele => ele.itemName == "tools")
    .itemValue.find(ele => ele.toolName == "Drag And Drop");


  let myStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  function delete_Goal() {
    Swal.fire({
      icon: 'warning',
      title: 'Warrning',
      text: `Do You Want Dlete This Goal ?!`,

      confirmButtonText: "Ok",
      cancelButtonText: "No",
      showCancelButton: true,

      confirmButtonColor: "red",
      cancelButtonColor: "#838383",
    }).then(function (check) {
      if (check.isConfirmed == true) {
        deleteGoal(goal.id);
        navigate(location.pathname);
      }
    })


  }

  function get_Text(e) {
    let text = e.target.value;
    let goalCopy = { ...goal };

    goalCopy.title = text;
    editingGoal(goalCopy);
    navigate(location.pathname);
  }

  function show_Goal(){
    $(goalContentRef.current).slideToggle(500);
  }


  
  return <StyledWrapper
    ref={setNodeRef}
    style={myStyle}
  >
    <div className="card position-relative d-flex flex-column align-items-center px-2 ">
      <div className="icon">
        <i onClick={delete_Goal} className="fa-solid fa-trash text-danger cursor-pointer"></i>
      </div>

      <div className="position-absolute top-0 start-0 m-3">
        {
          dragAndDrop != undefined && dragAndDrop.isActive == true ?
            <i {...attributes} {...listeners} className="fa-solid fa-bars cursor-cell fs-5 itemDragAndDrop"></i>
            : ""
        }
      </div>
        
      <div className="fw-medium">
        <button onClick={show_Goal} className=" btn btn-secondary mb-2">Show The Goal</button>
      </div>

      <div ref={goalContentRef} className="content">
        <textarea className="fw-medium" onChange={get_Text} defaultValue={goal.title} placeholder="Write Your Goal"></textarea>
      </div>
    </div>
  </StyledWrapper>
}

const StyledWrapper = styled.div`
  .card {
    width: 200px;
    height: fit-content;
    background-color: #eee;
    text-align: center;
    border: 10px solid #eee;
    border-radius: 20px;
    box-shadow: inset 5px 5px 10px #bbb, inset -5px -5px 10px #fff;
    transition: 0.5s;
  }

  
  .icon {
    width: 60px;
    height: 60px;
    flex-shrink: 0;
    font-size: 30px;
    background-color: #eee;
    margin: 20px auto;
    padding: 5px;
    border-radius: 50%;
    box-shadow: 8px 8px 10px #ddd, -8px -8px 10px #fff;
  }

  .content {
    color: #999;
    background-color: #eee;
    padding: 10px;
    margin: 5px 20px;
    border-radius: 8px;
    box-shadow: 8px 8px 10px #ddd, -8px -8px 10px #fff;
    width: 100%;
    display: none;
  }

  .content textarea{
    border: none;
    background-color: transparent;
    width: 100%;
    height: 100%;
    resize: none;
  }

  .content textarea:focus{
    outline: none;
  }

  .content h3 {
    text-shadow: 2px 2px 0px #fff;
}`;