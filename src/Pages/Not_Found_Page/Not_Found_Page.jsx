import { useRecoilState } from "recoil";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import { useEffect } from "react";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";

export default function Not_Found_Page() {
    let takeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];

    useEffect(function(){
        takeNamePagesAtom("Not found");
    } , []);


    return <section className=" d-flex flex-column justify-content-center align-items-center py-5">
        <h1>Not Found</h1>

        <div className="px-3 w-100">
            <Btn_Back URL={"/"}/>
        </div>
    </section>
}