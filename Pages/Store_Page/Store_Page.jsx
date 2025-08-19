import { Helmet } from 'react-helmet'
import Take_Name_Pages_Atom from '../../Atoms/Take_Name_Pages_Atom';
import { useEffect } from 'react';
import { useRecoilState } from 'recoil';
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
import The_Items from '../../Components/The_Items/The_Items';
// ============================================ //
export default function Store_Page() {
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];


    useEffect(function () {
        setTakeNamePagesAtom("Store");
    }, []);


    return <section>
        <Helmet>
            <title> Store Page </title>
        </Helmet>

        <div className=' mt-4 d-flex justify-content-center gap-3 mb-3 flex-wrap'>
            <The_Items title={"Dark mood"} currency={"diamond"} price={"2"} type={"theme"} />
            <The_Items title={"Drag And Drop"} currency={"money"} price={"60"} type={"tool"} />
        </div>


        <div className='px-3'>
            <Btn_Back URL={"/"} />
        </div>
    </section>
}
