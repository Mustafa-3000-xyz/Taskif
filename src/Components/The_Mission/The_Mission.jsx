import { motion } from 'framer-motion'
import styled from 'styled-components'
import { editingMission } from '../../db/db_To_Do_List';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import User_Items_Atom from '../../Atoms/User_Items_Atom';
import { useRecoilState } from 'recoil';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from "@dnd-kit/utilities";
// ============================================ //
export default function The_Mission({ id, myMission, mainMission, setInputBox_List }) {
    let navigate = useNavigate();
    let [userItemsAtom, setUserItemsAtom] = useRecoilState(User_Items_Atom);
    let { setNodeRef, attributes, listeners, transform, transition } = useSortable({ id });

    let myStyle = {
        transform: CSS.Transform.toString(transform),
        transition: "transform 0.1s",
    }

    function add_Money_And_Diamond(isComplete) {
        let arr = [...userItemsAtom];
        let money = { ...arr.find(ele => ele.itemName == "money") };
        let diamond = { ...arr.find(ele => ele.itemName == "diamond") };


        if (isComplete == true) {
            money.itemValue += 1;
            diamond.itemValue += 0.03;
        } else {
            money.itemValue -= 1;
            diamond.itemValue -= 0.03;
        }

        if (money.itemValue < 0) {
            money.itemValue = 0;
        }

        if (diamond.itemValue < 0) {
            diamond.itemValue = 0;
        }

        let result = arr.filter(ele => ele.itemName != "money" && ele.itemName != "diamond")
        result.push(money);
        result.push(diamond);

        setUserItemsAtom(result);
    }

    function complete_Mission() {
        let myMissionCopy = { ...myMission };
        let mainMissionCopy = { ...mainMission };
        let mission_ListCopy = [...mainMission.mission_List];

        if (myMissionCopy.isComplete == false) {
            myMissionCopy.isComplete = true;
            mainMissionCopy.missionsComplete += 1;
            add_Money_And_Diamond(true);
        } else {
            myMissionCopy.isComplete = false;
            mainMissionCopy.missionsComplete -= 1;
            add_Money_And_Diamond(false);
        }



        let result = mission_ListCopy.map(function (ele) {
            if (ele.id == myMissionCopy.id) {
                return myMissionCopy
            } else {
                return ele;
            }
        });

        mainMissionCopy.mission_List = result;




        editingMission(mainMissionCopy);
        navigate(location.pathname);
    }

    function delete_Mission() {
        let mainMissionCopy = { ...mainMission };
        let mission_ListCopy = [...mainMission.mission_List];

        Swal.fire({
            icon: 'warning',
            title: 'Warrning',
            text: `Do You Want Dlete This Mission => ${myMission.title}`,

            confirmButtonText: "Ok",
            cancelButtonText: "No",
            showCancelButton: true,

            confirmButtonColor: "red",
            cancelButtonColor: "#838383",
        }).then(function (check) {
            if (check.isConfirmed == true) {
                let result = mission_ListCopy.filter(ele => ele.id != myMission.id);
                mainMissionCopy.mission_List = result;

                if (myMission.isComplete == true) {
                    mainMissionCopy.missionsComplete -= 1;
                }

                setInputBox_List([]);
                editingMission(mainMissionCopy);
                navigate(location.pathname);
            }
        })


    }


    return <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
    >
        <StyleMission
            style={{
                backgroundColor: myMission.isComplete == false ? "#edede9" : "#2c6e49",
                color: myMission.isComplete == false ? "black" : "white",
                ...myStyle,
            }}
            ref={setNodeRef}
            {...attributes}
            {...listeners}
            className='cursor-cell transition-3s itemDragAndDrop'
        >
            <span className=' fs-3 fw-medium'>{myMission.title}</span>

            <div className='mt-2'>
                <i onPointerDown={(e) => e.stopPropagation()} onClick={delete_Mission} className="fa-solid fa-trash fs-5 cursor-pointer text-danger mx-1"></i>
                {
                    myMission.isComplete == false ?
                        <i onClick={complete_Mission} onPointerDown={(e) => e.stopPropagation()} className="fa-regular fa-circle fs-5 cursor-pointer mx-1"></i>
                        : <i onClick={complete_Mission} className="fa-solid fa-circle fs-5 cursor-pointer mx-1"></i>
                }
            </div>
        </StyleMission>

    </motion.div>
}


let StyleMission = styled.div`
    text-align: center;
    background-color: #edede9;
    margin-bottom: 10px;
    padding: 15px;
    border-radius: 5px;
    transition: all.3s;
`