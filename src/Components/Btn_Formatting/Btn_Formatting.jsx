import { useNavigate } from "react-router-dom";
import { deleteAllMission, editingMission } from "../../db/db_To_Do_List";
import { useRecoilState } from "recoil";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
import Recently_Visited_Atom from "../../Atoms/Recently_Visited_Atom";
import { useEffect } from "react";
// ============================================ //
export default function Btn_Formatting({ toDoListAtom }) {
    let userItemsAtom = useRecoilState(User_Items_Atom)[0];
    let formatInUserItemsAtom = userItemsAtom[0].itemValue;

    let navigate = useNavigate();
    let [recentlyVisited, setRecentlyVisited] = useRecoilState(Recently_Visited_Atom);


    function format_Rescently() {
        let result = null;

        for (let i = 0; i < toDoListAtom.length; i++) {

            for (let j = 0; j < recentlyVisited.length; j++) {
                let obj = { ...recentlyVisited[j] };

                if (obj.link.includes(toDoListAtom[i].link)) {
                    obj.title = toDoListAtom[i].date;
                    result = obj;
                }
            }
        }

        if (result != null) {
            let filter = recentlyVisited.filter(ele => ele.link != result.link);
            filter.unshift(result);

            setRecentlyVisited(filter);
        }
    }


    function format_From_First_Mission() {
        let arr = [];
        let count = 0;

        for (let i = 0; i < toDoListAtom.length; i++) {
            let obj = { ...toDoListAtom[i] };
            arr.push(obj);
        }
        for (let i = 0; i < arr.length; i++) {
            let [dd, mm, yy] = arr[i].date.split("/");
            let setDate = new Date(yy, mm - 1, Number(dd) + 1);
            count++;

            if (arr[i + 1] != undefined) {
                let day = setDate.toLocaleDateString("en-US", { weekday: "long" });

                arr[i + 1].date = `${setDate.getDate()} / ${setDate.getMonth() + 1} / ${setDate.getFullYear()}`;
                arr[i + 1].dayName = day;
            }
            arr[i].id = count;
        }
        deleteAllMission();

        for (let i = 0; i < arr.length; i++) {
            editingMission(arr[i]);
        }
        navigate(window.location.pathname);

    }

    function format_From_Today() {
        let arr = [];

        for (let i = 0; i < toDoListAtom.length; i++) {
            let obj = { ...toDoListAtom[i] };
            arr.push(obj);
        }

        let newDate = new Date();
        arr[0].id = 1;
        arr[0].date = `${newDate.getDate()} / ${newDate.getMonth() + 1} / ${newDate.getFullYear()}`;
        arr[0].dayName = newDate.toLocaleDateString("en-US", { weekday: "long" });

        for (let i = 1; i < arr.length; i++) {
            let firstEle = arr[i - 1];
            let [dd, mm, yy] = firstEle.date.split("/");
            let setDate = new Date(yy, mm - 1, Number(dd) + 1);


            arr[i].id = firstEle.id + 1;
            arr[i].date = `${setDate.getDate()} / ${setDate.getMonth() + 1} / ${setDate.getFullYear()}`;
            arr[i].dayName = setDate.toLocaleDateString("en-US", { weekday: "long" });
        }

        deleteAllMission();

        for (let i = 0; i < arr.length; i++) {
            editingMission(arr[i]);
        }
        navigate(window.location.pathname);

    }


    useEffect(function () {
        format_Rescently();
    }, [toDoListAtom]);



    return <button onClick={formatInUserItemsAtom == "formattingFromFirstMission" ? format_From_First_Mission : format_From_Today} className=" btn btn-outline-warning  px-3">
        Formatting
    </button>
}
