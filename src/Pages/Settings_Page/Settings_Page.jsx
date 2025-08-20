import { Helmet } from 'react-helmet'
import styled from 'styled-components'
import { useRecoilState } from 'recoil';
import Take_Name_Pages_Atom from '../../Atoms/Take_Name_Pages_Atom';
import { useEffect } from 'react';
import User_Items_Atom from '../../Atoms/User_Items_Atom';
import Btn_Formatting_Day_Settings from '../../Components/Btn_Formatting_Day_Settings/Btn_Formatting_Day_Settings';
import Btn_Formatting_Mission_Settings from '../../Components/Btn_Formatting_Mission_Settings/Btn_Formatting_Mission_Settings';
import Select_Theme_Settings from '../../Components/Select_Theme_Settings/Select_Theme_Settings';
import Drag_And_Drop_Settings from '../../Components/Drag_And_Drop_Settings/Drag_And_Drop_Settings';
import Btn_Back from '../../Components/Btn_Back/Btn_Back';
// ============================================ //
export default function Settings_Page() {
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];
    let [userItemsAtom, setUserItemsAtom] = useRecoilState(User_Items_Atom);
    let userItemsAtomCopy = [];

    for (let i = 0; i < userItemsAtom.length; i++) {
        userItemsAtomCopy.push({ ...userItemsAtom[i] });
    }

    useEffect(function () {
        setTakeNamePagesAtom("Settings");
    }, []);



    return <section className='mb-2 p-2'>
        <Helmet>
            <title> Settings Page </title>
        </Helmet>


        <div className='mt-1'>
            <h4 style={{opacity: ".5"}}>Formatting : </h4>
            <Btn_Formatting_Mission_Settings userItemsAtomCopy={userItemsAtomCopy} setUserItemsAtom={setUserItemsAtom} />
            <Btn_Formatting_Day_Settings userItemsAtomCopy={userItemsAtomCopy} setUserItemsAtom={setUserItemsAtom} />
        </div>

        <div className='mt-1'>
            <h4 style={{opacity: ".5"}}>Themes & Tools : </h4>
            <Drag_And_Drop_Settings />
            <Select_Theme_Settings />
        </div>
    </section>
}