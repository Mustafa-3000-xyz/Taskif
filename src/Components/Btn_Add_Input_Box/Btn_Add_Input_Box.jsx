import styled from 'styled-components';
// ============================================ //
export default function Btn_Add_Input_Box({ setInputBox_List , setIsHiddenInpBox , title}) {

    function add() {
        setInputBox_List([ Date.now() ]);
        setIsHiddenInpBox(false);
    }

    return <StyledWrapper>
        <button onClick={add}>
            {title}
        </button>
    </StyledWrapper>
}





let StyledWrapper = styled.div`
    &{
        width: 100%;
        height: 100%;
    }

  button {
    --bg: green;
    --text-color: #fff;
    position: relative;
    width: 100%;
    height: 100%;
    border: none;
    background: var(--bg);
    color: var(--text-color);
    padding: 1em;
    font-weight: bold;
    text-transform: uppercase;
    transition: 0.2s;
    border-radius: 5px;
    opacity: 0.8;
    letter-spacing: 1px;
    box-shadow:  0px 7px 2px, #000 0px 8px 5px;
  }

  button:hover {
    opacity: 1;
  }

  button:active {
    top: 4px;
    box-shadow: #00ca00 0px 3px 2px,#000 0px 3px 5px;
}`;