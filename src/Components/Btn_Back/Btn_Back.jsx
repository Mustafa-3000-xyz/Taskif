import { useNavigate } from "react-router-dom";
import styled from "styled-components";
// ============================================ //
export default function Btn_Back({ URL, widthBtn }) {
    let navigate = useNavigate();

    function handle_Back() {
        navigate(URL);
    }


    return <div id="btn-back-contianer" style={{ width: widthBtn, height: "60px" }}>
        <StyledWrapper className="w-100 h-100">
            <button onClick={handle_Back} className="w-100 h-100">
                <span className="shadow" />
                <span className="edge" />
                <p className="front text fw-medium fs-3 w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                    Back
                </p>
            </button>
        </StyledWrapper>
    </div>

}

const StyledWrapper = styled.div`
 @media screen and (max-width: 700px){
    &{
        display: flex;
    }
 }

  @media screen and (min-width: 701px){
    &{
        display: none;
    }
 }

  button {
   position: relative;
   border: none;
   background: transparent;
   padding: 0;
   cursor: pointer;
   outline-offset: 4px;
   transition: filter 250ms;
   user-select: none;
   touch-action: manipulation;
  }

  .shadow {
   position: absolute;
   top: 0;
   left: 0;
   width: 100%;
   height: 100%;
   border-radius: 12px;
   background: hsl(0deg 0% 0% / 0.25);
   will-change: transform;
   transform: translateY(2px);
   transition: transform
      600ms
      cubic-bezier(.3, .7, .4, 1);
  }

  .edge {
   position: absolute;
   top: 0;
   left: 0;
   width: 100%;
   height: 100%;
   border-radius: 12px;
         background: linear-gradient(
      to left,
      hsl(340deg 100% 16%) 0%,
      hsl(340deg 100% 32%) 8%,
      hsl(340deg 100% 32%) 92%,
      hsl(340deg 100% 16%) 100%
    );
  }

  .front {
   display: block;
   position: relative;
   padding: 12px 27px;
   border-radius: 12px;
   font-size: 1.1rem;
   color: white;
   background: crimson;
   will-change: transform;
   transform: translateY(-4px);
   transition: transform
      600ms
      cubic-bezier(.3, .7, .4, 1);
  }

  button:hover {
   filter: brightness(110%);
  }

  button:hover .front {
   transform: translateY(-6px);
   transition: transform
      250ms
      cubic-bezier(.3, .7, .4, 1.5);
  }

  button:active .front {
   transform: translateY(-2px);
   transition: transform 34ms;
  }

  button:hover .shadow {
   transform: translateY(4px);
   transition: transform
      250ms
      cubic-bezier(.3, .7, .4, 1.5);
  }

  button:active .shadow {
   transform: translateY(1px);
   transition: transform 34ms;
  }

  button:focus:not(:focus-visible) {
   outline: none;
}`;