import { Route, Routes, useLocation } from "react-router-dom";
import Bar_Info from "./Components/Bar_Info/Bar_Info";
import Menu from "./Components/Menu/Menu";
import { useEffect, useRef, useState } from "react";
import { useRecoilState } from "recoil";
import To_Do_List_Atom from "./Atoms/To_Do_List_Atom";
import Notes_List_Atom from "./Atoms/Notes_List_Atom";
import { getAllMission } from "./db/db_To_Do_List";
import Goals_List_Atom from "./Atoms/Goals_List_Atom";
import { getAllGoals } from "./db/db_Goals_List";
import { getAllNotes } from "./db/db_Notes_List";
import Take_Name_Pages_Atom from "./Atoms/Take_Name_Pages_Atom";
import User_Items_Atom from "./Atoms/User_Items_Atom";
import Recently_Visited_Atom from "./Atoms/Recently_Visited_Atom";
import generate_Id from "./generate_Id";

import Home_Page from "./Pages/Home_Page/Home_Page";
import Show_Mission_Page from "./Pages/Show_Mission_Page/Show_Mission_Page";
import Store_Page from "./Pages/Store_Page/Store_Page";
import Settings_Page from "./Pages/Settings_Page/Settings_Page";
import Goals_Page from "./Pages/Goals_Page/Goals_Page";
import Result_Search_Page from "./Pages/Result_Search_Page/Result_Search_Page";
import To_Do_List_Page from "./Pages/To_Do_List_Page/To_Do_List_Page";
import Not_Found_Page from "./Pages/Not_Found_Page/Not_Found_Page";
import Notes_Page from "./Pages/Notes_Page/Notes_Page"

import $ from "jquery"
import Loading_Page from "./Pages/Loading_Page/Loading_Page";
// ============================================ //
export default function App() {
  let location = useLocation();
  let [isHiddenMenu, setIsHiddenMenu] = useState(false);
  let [isLoading, setIsLoading] = useState(true);
  let loadingRef = useRef();


  let setToDoListAtom = useRecoilState(To_Do_List_Atom)[1];
  let setGoalsListAtom = useRecoilState(Goals_List_Atom)[1];
  let setNotesListAtom = useRecoilState(Notes_List_Atom)[1];
  let [recentlyVisited, setRecentlyVisited] = useRecoilState(Recently_Visited_Atom);

  let userItemsAtom = useRecoilState(User_Items_Atom)[0];
  let takeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[0];
  let themes_List = userItemsAtom.find(ele => ele.itemName == "themes");


  localStorage.setItem("userItems", JSON.stringify(userItemsAtom));
  localStorage.setItem("recentlyVisited", JSON.stringify(recentlyVisited));
  localStorage.setItem("componentName", JSON.stringify(takeNamePagesAtom));
  // =========== //

  async function fetch() {
    let resultGetAllMission = await getAllMission();
    let resultGetAllGoals = await getAllGoals();
    let resultGetAllNotes = await getAllNotes();

    setToDoListAtom(resultGetAllMission);
    setGoalsListAtom(resultGetAllGoals);
    setNotesListAtom(resultGetAllNotes);
  }

  function set_Theme() {
    themes_List.itemValue.forEach(ele => {
      if (ele.themeName == "Dark mood" && ele.isActive == true) {
        document.body.style.cssText = `
          background-color: #1c1e21;
          color: white;
        `
      } else if (ele.themeName == "Light mood" && ele.isActive == true) {
        document.body.style.cssText = `
          background-color: white;
          color: black;
        `;
      }
    });
  }

  function spy_PathName() {
    if (location.pathname != "/" && takeNamePagesAtom != "Not found" && takeNamePagesAtom != "Taskif") {
      let check = false;


      let recentlyObj = {
        id: generate_Id("recently_"),
        title: takeNamePagesAtom,
        link: location.pathname
      }

      recentlyVisited.forEach(ele => {
        if (ele.title == takeNamePagesAtom) {
          check = true;
        }
      });


      if (check == false) {
        setRecentlyVisited(prev => [recentlyObj, ...prev]);
      }
    }


    if (recentlyVisited.length > 4) {
      let result = recentlyVisited.slice(0, 4);

      setRecentlyVisited(result);
    }
  }
  // =========== //
  useEffect(function () {
    fetch();
  }, [location]);

  useEffect(function () {
    set_Theme();
  }, [themes_List]);

  useEffect(function () {
    spy_PathName();
  }, [takeNamePagesAtom]);

  useEffect(function () {
    window.addEventListener("resize", function (e) {
      if (e.target.innerWidth >= 701) {
        setIsHiddenMenu(false);
      }
    });


    window.document.body.addEventListener("click", function (e) {
      let target = e.target;

      if (target.getAttribute("id") != "menuBar") {
        setIsHiddenMenu(false);
      }
    });


    $(document).ready(function () {
      $(loadingRef.current).fadeOut(5000 , function(){
        setIsLoading(false);
      })
    })
  }, []);

  // =========== //

  return <main className="d-flex">
    {
      isLoading == true ?
        <Loading_Page loadingRef={loadingRef} />
        : <>
          <Menu isHiddenMenu={isHiddenMenu} />

          <div className="w-100">
            <Bar_Info setIsHiddenMenu={setIsHiddenMenu} />
            <Routes>
              <Route path="/" element={<Home_Page />} />
              <Route path="/store_page" element={<Store_Page />} />
              <Route path="/settings_page" element={<Settings_Page />} />
              <Route path="/goals_page" element={<Goals_Page />} />
              <Route path="/to_do_list_page" element={<To_Do_List_Page />} />
              <Route path="/show_mission_page/:id" element={<Show_Mission_Page />} />
              <Route path="/notes_page" element={<Notes_Page />} />
              <Route path="/result_search_page" element={<Result_Search_Page />} />
              <Route path="*" element={<Not_Found_Page />} />
            </Routes>
          </div>
        </>
    }
  </main>
}