import { useEffect, useState } from "react"
import Search from "../../Components/Search/Search";
import Img_And_Title from "../../Components/Img_And_Title/Img_And_Title";
import { Helmet } from "react-helmet";
import Recently_Visited from "../../Components/Recently_Visited/Recently_Visited";
import { useRecoilState } from "recoil";
import Take_Name_Pages_Atom from "../../Atoms/Take_Name_Pages_Atom";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
import { AnimatePresence } from "framer-motion";
import Explain from "../../Components/Explain/Explain";
// ============================================ //
export default function Home_Page() {
    let [isNightOrDay, setIsNightOrDay] = useState("");
    let userItemsAtom = useRecoilState(User_Items_Atom)[0];
    let setTakeNamePagesAtom = useRecoilState(Take_Name_Pages_Atom)[1];
    let [isExplain, setIsExplain] = useState(false);

    let moneyUser = userItemsAtom
        .find(ele => ele.itemName == "money").itemValue;

    let diamondUser = userItemsAtom
        .find(ele => ele.itemName == "diamond").itemValue.toFixed(2);

    function handle_Explain() {
        setIsExplain(true);
    }


    useEffect(function () {
        let newDate = new Date();
        let getHoures = newDate.getHours();
        let result = getHoures >= 12 ? "afternoon" : "morning";
        setIsNightOrDay(result);
        setTakeNamePagesAtom("Taskif")
    }, []);

    return <section className="mt-3 ">
        <Helmet>
            <title>
                Home Page
            </title>
        </Helmet>

        <div className="d-flex justify-content-center align-items-center gap-1">
            <div style={{ width: 50, height: 50 }}>
                <img className="w-100 h-100 rounded-2" src="home.gif" alt="" />
            </div>


            <h3 className="m-0">Good {isNightOrDay}</h3>
        </div>

        <div className=" px-2">
            <Search />
        </div>

        <div className=" px-2">
            <Recently_Visited />
        </div>

        <div className="mt-5 px-2">
            <h3>
                <i className="fa-solid fa-wallet"></i> The Wallet :
            </h3>

            <div className=" d-flex justify-content-around">
                <Img_And_Title imgWidth={300} title={`Your money : ${moneyUser}$`} imgSrc={"money.gif"} />
                <Img_And_Title imgWidth={300} title={`Your diamond : ${diamondUser}`} imgSrc={"diamond.gif"} />
            </div>
        </div>

        <div style={{backgroundColor: "#f7f7f7"}} className="p-1 d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2 mt-1">
                <a target="_blank" href="https://t.me/FoxJs705">
                    <i className="fa-brands fa-telegram text-black fs-3"></i>
                </a>

                <a target="_blank" href="https://www.facebook.com/profile.php?id=61578008518762">
                    <i className="fa-brands fa-facebook text-black fs-3"></i>
                </a>
            </div>

            <i onClick={handle_Explain} className="fa-solid fa-circle-question fs-3 text-black cursor-pointer info-icon"></i>
        </div>

        <AnimatePresence>
            {isExplain && <Explain setIsExplain={setIsExplain} />}
        </AnimatePresence>
    </section>
}