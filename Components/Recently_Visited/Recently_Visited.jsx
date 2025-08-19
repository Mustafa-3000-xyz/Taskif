import { useRecoilState } from "recoil";
import Recently_Visited_Atom from "../../Atoms/Recently_Visited_Atom";
import Img_And_Title from "../../Components/Img_And_Title/Img_And_Title";
import styled from "styled-components";
import { Link } from "react-router-dom";
// ============================================ //
export default function Recently_Visited() {
    let recentlyVisited = useRecoilState(Recently_Visited_Atom)[0];


    return <div className="mt-5">
        <h3>
            <i className="fa-solid fa-eye"></i> Recently visited :
        </h3>

        {
            recentlyVisited.length > 0 ?
                <div className="d-flex gap-3 flex-wrap justify-content-center">
                    {
                        recentlyVisited.map(ele => <Link className=" text-decoration-none text-black" to={ele.link} key={ele.id}>
                            <StyledRecently>
                                <span>{ele.title}</span>
                            </StyledRecently>
                        </Link>)
                    }
                </div>

                : <div>
                    <div className="d-flex justify-content-center p-1">
                        <Img_And_Title imgWidth={400} title={"Hey Man, You haven't visited this yet."} imgSrc={"Not found in home.svg"} />
                    </div>
                </div>
        }
    </div>
}


let StyledRecently = styled.div`
    width: 150px;
    height: 100px;
    border-radius: 10px;
    box-shadow: 2px 2px 10px black;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 700;
    background-color: white;
`;