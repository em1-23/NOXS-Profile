import React from "react";
import ReactLogo from './assets/react.svg';
function About(){
    return(
        <div className="About-Me" id="About">
            <h1 className="CyberBank">About ME</h1>
            <section className="About">
                <p className="Description">
                    I'm a Personal Creative Developer And Designer <br />
                    With Over 2 Years in <div className="Script JS"></div> And 1 Year Of in <img src={ReactLogo} alt="" style={{width:'30px' , height:'30px' , margin:"0 0"}} /> And <div className="Script"></div> <br />
                    With Also 3 Years In CSS AND HTML Designs <br /><br />
                    When I Code Always Use React.js As A <span className="Script JS"></span> And Some Projects With <span className="Script"></span> <br />
                    And Some Time Use <span className="Rovelink">Vanila JS</span> But Not Always Use Vanila And IN UX DEsign<br />
                    I Use Canva Or Figma But I Prefere Canva And Use Figma SomeTimes .<br />
                    <br /><br />
                    And I'm Ready To Use Every Atom In My Miend To Be Useful On Your Project <br />
                </p>
                <img src="" />
            </section>
        </div>
    );
}

export default About;
