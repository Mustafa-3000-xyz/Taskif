import { atom } from "recoil";

let Recently_Visited_Atom = atom({
    key: "Recently_Visited_Atom",
    default: JSON.parse(localStorage.getItem("recentlyVisited")) || []
});

export default Recently_Visited_Atom;