import { useRecoilState } from "recoil";
import styled from "styled-components";
import User_Items_Atom from "../../Atoms/User_Items_Atom";
// ============================================ //
export default function The_Items({ title, currency, type, price }) {
  let [userItemsAtom, setUserItemsAtom] = useRecoilState(User_Items_Atom);

  let themes = useRecoilState(User_Items_Atom)[0]
    .find(ele => ele.itemName == "themes");

  let tools = useRecoilState(User_Items_Atom)[0]
    .find(ele => ele.itemName == "tools");

  let moneyUser = userItemsAtom
    .find(ele => ele.itemName == "money");

  let diamondUser = userItemsAtom
    .find(ele => ele.itemName == "diamond");


  let findTitle = themes.itemValue.find(function (ele) {
    return ele.themeName == title
  }) != undefined ? true : tools.itemValue.find(ele => ele.toolName == title) != undefined;


  function buy_Theme() {
    if (currency == "diamond") {
      if (diamondUser.itemValue >= price) {
        let obj = {
          themeName: title,
          isActive: false
        }

        let themesCopy = { ...themes, itemValue: new Array(...themes.itemValue, obj) };
        let diamondUserCopy = { ...diamondUser, itemValue: diamondUser.itemValue - price };
        let result = userItemsAtom.filter(ele => ele.itemName != "diamond" && ele.itemName != "themes");

        result.push(diamondUserCopy)
        result.push(themesCopy);


        setUserItemsAtom(result);
      }
    }

    else if (currency == "money") {
      if (moneyUser.itemValue >= price) {
        let obj = {
          themeName: title,
          isActive: false
        }

        let themesCopy = { ...themes, itemValue: new Array(...themes.itemValue, obj) };
        let moneyUserCopy = { ...moneyUser, itemValue: moneyUser.itemValue - price };
        let result = userItemsAtom.filter(ele => ele.itemName != "money" && ele.itemName != "themes");

        result.push(moneyUserCopy);
        result.push(themesCopy);


        setUserItemsAtom(result);
      }
    }
  }

  function buy_Tool() {
    if (currency == "diamond") {
      if (diamondUser.itemValue >= price) {
        let obj = {
          toolName: title,
          isActive: false
        }

        let toolsCopy = { ...tools, itemValue: new Array(...tools.itemValue, obj) };
        let diamondUserCopy = { ...diamondUser, itemValue: diamondUser.itemValue - price };
        let result = userItemsAtom.filter(ele => ele.itemName != "diamond" && ele.itemName != "tools");

        result.push(diamondUserCopy);
        result.push(toolsCopy);


        setUserItemsAtom(result);
      }
    }

    else if (currency == "money") {
      if (moneyUser.itemValue >= price) {
        let obj = {
          toolName: title,
          isActive: false
        }

        let toolsCopy = { ...tools, itemValue: new Array(...tools.itemValue, obj) };
        let moneyUserCopy = { ...moneyUser, itemValue: moneyUser.itemValue - price };
        let result = userItemsAtom.filter(ele => ele.itemName != "money" && ele.itemName != "tools");

        result.push(moneyUserCopy);
        result.push(toolsCopy);


        setUserItemsAtom(result);
      }
    }
  }

  function buy() {
    if (type == "tool") {
      buy_Tool();
    } else {
      buy_Theme();
    }
  }

  return <StyledWrapper>
    <div className="card">
      <h4 className="text-white-50 text-capitalize">{type}</h4>
      <div className="card__subtitle text-center">{title}</div>

      <div className="card__wrapper h-100">
        <div className="text-white fw-medium fs-6">
          <span className="text-capitalize"> {currency} = {currency == "money" ? `${price}$` : price} </span>
        </div>

        <div>
          {
            findTitle == true ?
              <button className="btn btn-success fs-5">
                <i className="fa-solid fa-check"></i>
              </button>
              : <button onClick={buy} className="btn btn-outline-warning fs-5">
                <i className="fa-solid fa-sack-dollar"></i>
              </button>
          }

        </div>
      </div>
    </div>
  </StyledWrapper>
}


const StyledWrapper = styled.div`
  .card {
    --main-color: #dedede;
    --sub-color: #ccc;
    --bg-color: #323232;
    --accent-color: #BC8D66;
    position: relative;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    width: 270px;
    padding: 25px;
    border-radius: 25px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background-color: var(--bg-color);
    transition: all 0.2s;
    cursor: pointer;
    box-shadow: 0px 0px 5px -1.5px #000;
  }

  .card::before {
    content: '';
    width: 99%;
    height: 99%;
    background: var(--sub-color);
    position: absolute;
    z-index: -1;
    top: 1px;
    left: 1px;
    border-radius: 25px;
    transition: all 0.3s;
  }

  .card__wrapper {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .card__img {
    width: 100%;
  }

  .card__title {
    color: var(--main-color);
    font-weight: 900;
    font-size: 25px;
  }

  .card__subtitle {
    color: var(--sub-color);
    font-weight: 600;
    font-size: 20px;
  }

  .card__icon {
    width: 40px;
    height: 40px;
    transform: rotate(-45deg);
    transition: all 0.3s;
  }

  .card__icon svg {
    width: 100%;
    height: 100%;
  }

  .card__icon g {
    fill: var(--main-color);
  }

  .card__icon circle, polyline, line {
    stroke: var(--main-color);
  }

  .card:hover .card__icon {
    transform: rotate(0);
  }

  .card:hover .card__icon circle, .card:hover .card__icon polyline, .card:hover .card__icon line {
    stroke: var(--accent-color);
  }

  .card:hover .card__icon g {
    fill: var(--accent-color);
  }

  .card:hover {
    box-shadow: 0px 0px 20px -5px #000;
  }

  .card:hover::before {
    transform: rotate(10deg);
    box-shadow: 0px 0px 20px -5px #000;
  }

  /* remove svg from class ="card__img" and last styles below css code before use */
  .st1 {
    fill: #fff
  }

  .st2 {
    fill: none;
    stroke: #242c88;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-miterlimit: 10
  }

  .st7 {
    fill: #589fff
  }

  .st9 {
    fill: #bc8d66
  }

  .st15,.st16 {
    opacity: .4;
    fill: #242c88
  }

  .st16 {
    opacity: .2
  }

  .st18 {
    fill: #ffc408
  }

  .st53 {
    fill: none;
    stroke: #242c88;
    stroke-width: 1.848;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-miterlimit: 10
  }`;