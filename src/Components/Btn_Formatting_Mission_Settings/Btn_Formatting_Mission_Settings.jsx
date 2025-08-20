import styled from "styled-components";
// ============================================ //
export default function Btn_Formatting_Mission_Settings({ userItemsAtomCopy, setUserItemsAtom }) {
    let formattingInUserItemsAtom = userItemsAtomCopy[0].itemValue;


    function formatting_From_First_Mission() {

        if (formattingInUserItemsAtom == "formattingFromFirstMission") {
            userItemsAtomCopy[0].itemValue = "formattingFromThisDay";

            setUserItemsAtom(userItemsAtomCopy)
        } else {
            userItemsAtomCopy[0].itemValue = "formattingFromFirstMission";

            setUserItemsAtom(userItemsAtomCopy)
        }
    }

    return <div className='d-flex justify-content-between align-items-center mb-2 p-3 rounded-2 text-light bg-black'>
        <h3 className="m-0">Formatting from first mission</h3>

        <StyledBtn style={{ backgroundColor: formattingInUserItemsAtom == "formattingFromFirstMission" ? "green" : "crimson" }}>
            <button
                onClick={formatting_From_First_Mission}
                className={`bg-transparent ${formattingInUserItemsAtom == "formattingFromFirstMission" ? "text-end" : "text-start"}  transition-3s w-100 border-0 fs-5`}
            >
                <i className="fa-solid fa-circle"></i>
            </button>
        </StyledBtn>
    </div>
}

let StyledBtn = styled.div`
    transition: all.3s;
    background-color: crimson;
    width: 60px;
    border-radius: 22px;
`;