import { useRecoilState } from 'recoil';
import styled from 'styled-components';
import User_Items_Atom from "../../Atoms/User_Items_Atom";
import { Link } from 'react-router-dom';
// ============================================ //
export default function Drag_And_Drop_Settings() {
    let [userItemsAtom, setUserItemsAtom] = useRecoilState(User_Items_Atom);
    let tools = userItemsAtom.find(ele => ele.itemName == "tools");
    let findDragAndDrop = tools.itemValue.find(ele => ele.toolName == "Drag And Drop");

    function active_Drag_And_Drop() {
        let findDragAndDropCopy;

        if (findDragAndDrop.isActive == false) {
            findDragAndDropCopy = { ...findDragAndDrop, isActive: true };
        }else{
            findDragAndDropCopy = { ...findDragAndDrop, isActive: false };
        }

        let toolsCopy = {...tools , itemValue: [...tools.itemValue]};
        let resultToolsCopy = toolsCopy.itemValue.filter(ele => ele.toolName != "Drag And Drop");
        
        resultToolsCopy.push(findDragAndDropCopy);
        toolsCopy.itemValue = resultToolsCopy

        let result = userItemsAtom.filter(ele => ele.itemName != "tools");
        
        result.push(toolsCopy);
        setUserItemsAtom(result);
    }


    return <>
        {
            findDragAndDrop != undefined ?
                <div className='d-flex justify-content-between align-items-center mb-2 p-3 rounded-2 text-light bg-black'>
                    <h3 className="m-0">Drag and drop</h3>

                    <StyledBtn style={{ backgroundColor: findDragAndDrop.isActive == false ? "crimson" : "green" }}>
                        <button
                            className={`bg-transparent ${findDragAndDrop.isActive == false ? "text-start" : "text-end"} transition-3s w-100 border-0 fs-5`}
                            onClick={active_Drag_And_Drop}
                        >
                            <i className="fa-solid fa-circle"></i>
                        </button>
                    </StyledBtn>
                </div>

                : <div className='mb-2 p-3 rounded-2 text-light bg-black d-flex justify-content-between align-items-center' style={{ background: "linear-gradient(88.39deg,#6c93ff -2.56%,#976fff 51.27%,#df69d1 107.39%)" }}>
                    <h3 className="m-0">Drag and drop</h3>

                    <Link to={"/store_page"}>
                        <button className=' btn btn-warning fw-medium'>Buy</button>
                    </Link>
                </div>
        }
    </>


}


let StyledBtn = styled.div`
    transition: all.3s;
    background-color: crimson;
    width: 60px;
    border-radius: 22px;
`;