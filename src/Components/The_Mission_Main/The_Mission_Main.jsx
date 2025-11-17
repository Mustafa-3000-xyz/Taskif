import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import styled from "styled-components"
import { deleteMission } from "../../db/db_To_Do_List";
import Swal from "sweetalert2";
import { useRecoilState } from "recoil";
import Recently_Visited_Atom from "../../Atoms/Recently_Visited_Atom";
// ============================================ //
export default function The_Mission({ mission }) {
    let navigate = useNavigate();
    let [recentlyVisited, setRecentlyVisited] = useRecoilState(Recently_Visited_Atom);


    function delete_Mission(e) {
        e.preventDefault();
        Swal.fire({
            icon: 'warning',
            title: 'Warrning',
            text: `Do You Want Delete This mission => #${mission.id}?`,

            confirmButtonText: "Ok",
            cancelButtonText: "No",
            showCancelButton: true,

            confirmButtonColor: "red",
            cancelButtonColor: "#838383",
        }).then(function (check) {
            if (check.isConfirmed == true) {
                for (let i = 0; i < recentlyVisited.length; i++) {
                    let getId = recentlyVisited[i].link.includes(mission.link);

                    if (getId) {
                        let result = recentlyVisited.filter(ele => ele.link != recentlyVisited[i].link);
                        setRecentlyVisited(result);
                    }
                }

                deleteMission(mission.id);
                navigate(window.location.pathname);
            }
        })

    }

    return <motion.div initial={{ opacity: .3, scale: .5 }} animate={{ opacity: 1, scale: 1.1 }} transition={{ duration: .3 }}>
        <Link to={`/show_mission_page/${mission.link}`} className=" text-decoration-none">
            <Styled className=" rounded-1 position-relative" >
                <i onClick={delete_Mission} className="fa-solid cursor-pointer fa-trash-can position-absolute top-0 end-0 m-2 text-danger fs-4"></i>
                <h4>#{mission.id}</h4>
                <span>{mission.date}</span>
            </Styled>
        </Link>
    </motion.div>
}

let Styled = styled.div`
    text-align: center;
    width: 150px;
    height: 150px;
    background-color: black;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    cursor: cell;
    transition: all.3s;
    &:hover{
        background-color: #f8f9fa;
        color: black;
    }
`