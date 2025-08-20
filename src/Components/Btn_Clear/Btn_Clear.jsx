import { useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import Swal from "sweetalert2";
import Recently_Visited_Atom from "../../Atoms/Recently_Visited_Atom";
// ============================================ //
export default function Btn_Clear({ method, title, type }) {
    let navigate = useNavigate();
    let [recentlyVisited, setRecentlyVisited] = useRecoilState(Recently_Visited_Atom);


    function clear() {
        Swal.fire({
            icon: 'warning',
            title: 'Warrning',
            text: title,

            confirmButtonText: "Ok",
            cancelButtonText: "No",
            showCancelButton: true,

            confirmButtonColor: "red",
            cancelButtonColor: "#838383",
        }).then(function (check) {
            if (check.isConfirmed == true) {
                if (type != undefined) {
                    if (type.name == "toDoList") {
                        let result = recentlyVisited.filter(ele => !ele.link.includes("/show_mission_page"));
                        setRecentlyVisited(result);
                    } else if (type.name == "notes") {
                        type.tool([]);
                    }
                }

                method();
                navigate(window.location.pathname);
            }
        })
    }

    return <button onClick={clear} className=' btn btn-outline-danger px-3'>
        Clear All
    </button>
}
