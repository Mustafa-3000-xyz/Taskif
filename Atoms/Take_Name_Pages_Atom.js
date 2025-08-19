import { atom } from "recoil";

let Take_Name_Pages_Atom = atom({
    key: "Take_Name_Pages_Atom",
    default: JSON.parse(localStorage.getItem("componentName")) || ""
});

export default Take_Name_Pages_Atom;