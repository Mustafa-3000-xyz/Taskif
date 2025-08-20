import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { deleteNote, editingNote } from '../../db/db_Notes_List';
import Swal from 'sweetalert2';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from "@dnd-kit/utilities";
import { useRecoilState } from 'recoil';
import User_Items_Atom from "../../Atoms/User_Items_Atom";
// ============================================ //
export default function The_Note({ note, id, setInputBox_List }) {
    let navigate = useNavigate();
    let { setNodeRef, attributes, listeners, transform, transition } = useSortable({ id });
    let dragAndDrop = useRecoilState(User_Items_Atom)[0].find(ele => ele.itemName == "tools")
        .itemValue.find(ele => ele.toolName == "Drag And Drop");

    let myStyle = {
        transform: CSS.Transform.toString(transform),
        transition,
    }

    function take_Text(e) {
        let text = e.target.value;
        let noteCopy = { ...note };

        noteCopy.content = text;

        editingNote(noteCopy);
        navigate(location.pathname);
    }

    function delete_Note() {
        Swal.fire({
            icon: 'warning',
            title: 'Warrning',
            text: `Do You Want Delte This Note ?1`,

            confirmButtonText: "Ok",
            cancelButtonText: "No",
            showCancelButton: true,

            confirmButtonColor: "red",
            cancelButtonColor: "#838383",
        }).then(function (check) {
            if (check.isConfirmed == true) {
                setInputBox_List([]);
                deleteNote(note.id);
                navigate(location.pathname);
            }
        })
    }

    return <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
    >

        <StyledWrapper style={myStyle} ref={setNodeRef} {...attributes} {...listeners} className='itemDragAndDrop'>
            <div className="book position-relative">
                <div className=' position-absolute d-flex align-items-center gap-3 top-0 end-0 m-2 me-3'>
                    {
                        dragAndDrop != undefined && dragAndDrop.isActive == true ?
                            <i className="fa-solid fa-ellipsis cursor-cell fs-4"></i>
                            : ""
                    }
                    <i onPointerDown={e => e.stopPropagation()} onClick={delete_Note} className="fa-solid fa-trash-can text-danger fs-4 cursor-pointer"></i>
                </div>

                <textarea onPointerDown={e => e.stopPropagation()} defaultValue={note.content} onChange={take_Text} placeholder='Write your note'></textarea>

                <div className="cover ">
                    <span className=' text-white transition-5s fw-medium'>{note.title}</span>
                </div>
            </div>
        </StyledWrapper>
    </motion.div>
}

const StyledWrapper = styled.div`
  .book {
    position: relative;
    width: 200px;
    height: 150px;
    background-color: dark;
    -webkit-box-shadow: 1px 1px 12px #000;
    box-shadow: 1px 1px 12px #000;
    -webkit-transform: preserve-3d;
    -ms-transform: preserve-3d;
    transform: preserve-3d;
    -webkit-perspective: 2000px;
    perspective: 2000px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    color: #000;

    textarea{
        width: 100%;
        height: 100%;
        resize: none;
        padding: 30px 12px;
        
        &:focus{
            outline: none;
        }
    }
}

  .cover {
    top: 0;
    position: absolute;
    background-color: black;
    width: 100%;
    height: 100%;

    cursor: pointer;
    -webkit-transition: all 0.5s;
    transition: all 0.5s;
    -webkit-transform-origin: 0;
    -ms-transform-origin: 0;
    transform-origin: 0;
    -webkit-box-shadow: 1px 1px 12px #000;
    box-shadow: 1px 1px 12px #000;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    overflow: hidden;
  }

  .book:hover .cover {
    -webkit-transition: all 0.5s;
    transition: all 0.5s;
    -webkit-transform: rotatey(-90deg);
    -ms-transform: rotatey(-90deg);
    transform: rotatey(-90deg);
    span{
        opacity: .1;
    }

  }

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }`;