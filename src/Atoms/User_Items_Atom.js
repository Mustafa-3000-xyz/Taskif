import { atom } from "recoil";

let User_Items_Atom = atom({
    key: "User_Items_Atom",

    default: JSON.parse(localStorage.getItem("userItems")) || [
        { itemName: "formattingType", itemValue: "formattingFromFirstMission" },
        { itemName: "money", itemValue: 0 },
        { itemName: "diamond", itemValue: 0 },
        { itemName: "tools", itemValue: [] },
        { itemName: "themes", itemValue: [{ themeName: "Light mood", isActive: true }] },

    ]
});

export default User_Items_Atom;