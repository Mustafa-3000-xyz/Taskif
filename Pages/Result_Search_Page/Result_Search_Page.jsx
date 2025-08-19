import { useRecoilState } from "recoil";
import Search_Result_Atom from "../../Atoms/Search_Result_Atom";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { isArray } from "jquery";
import Btn_Back from "../../Components/Btn_Back/Btn_Back";
// ============================================ //
export default function Result_Search_Page() {
    let searchResultAtom = useRecoilState(Search_Result_Atom)[0];



    return <section className="px-3 my-2 d-flex flex-column gap-3">
        {
            searchResultAtom.length > 0 ?
                <>
                    {
                        searchResultAtom.map((ele, i) => <StyledSearch key={i}>
                            <Link className=" text-black text-decoration-none" to={ele.linkGo}>
                                <h3>{ele.ref}</h3>
                                <div className=" d-flex justify-content-center gap-4">
                                    {
                                        isArray(ele.title) == false ? ele.title : <>
                                            <p className="m-0">{ele.title[1]}</p>
                                            <p className="m-0">{ele.title[0]}</p>
                                        </>
                                    }
                                </div>
                            </Link>
                        </StyledSearch>
                        )
                    }
                </> : <p className=" text-center fs-5">Not Found</p>
        }

        <Btn_Back URL={"/"} />
    </section>
}


let StyledSearch = styled.div`
    background-color: white;
    text-align: center;
    padding: 8px;
    box-shadow: 2px 2px 10px black;
    border-radius: 5px;
    cursor: pointer;

    h3{
        text-transform: capitalize;
    }
`