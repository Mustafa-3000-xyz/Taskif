import { motion } from "framer-motion"
import styled from "styled-components"
import { deleteGoal, editingGoal } from "../../db/db_Goals_List";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
// ============================================ //
export default function The_Goal({ goal, id }) {
  let navigate = useNavigate();
  let { setNodeRef, attributes, listeners, transform, transition } = useSortable({ id });
  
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

  return <StyledWrapper
    ref={setNodeRef}
    {...attributes}
    style={myStyle}
  >
    <div {...listeners} className="card d-flex flex-column align-items-center px-2 itemDragAndDrop">
      <div className="icon">
        <i onPointerDown={(e) => e.stopPropagation()}  onClick={delete_Goal} className="fa-solid fa-trash text-danger cursor-pointer"></i>
      </div>

      <div className="content">
        <textarea onPointerDown={(e) => e.stopPropagation()} className="fw-medium" onChange={get_Text} defaultValue={goal.title} placeholder="Write Your Goal"></textarea>
      </div>
    </div>
  </StyledWrapper>
}


const StyledWrapper = styled.div`
  .card {
    width: 200px;
    height: 150px;
    background-color: #eee;
    text-align: center;
    border: 10px solid #eee;
    border-radius: 20px;
    box-shadow: inset 5px 5px 10px #bbb, inset -5px -5px 10px #fff;
    transition: 0.5s;
    cursor: cell;
  }

  .card:hover {
    height: 254px;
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
    transform: translateY(-80px) scale(0);
    transition: all 0.5s;
    height: 80%;
    width: 100%;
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

  .card:hover .content {
    transform: translateY(0) scale(1)
  }

  .content h3 {
    text-shadow: 2px 2px 0px #fff;
  }`;
