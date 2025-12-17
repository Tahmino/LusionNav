import React, { useState, useEffect } from "react";
import { gsap } from "gsap";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);



  const handleClick = () => {
    setMenuOpen(prev => !prev);
  };

  useEffect(() => {
    if (menuOpen) {
      // OPEN animation
      gsap.fromTo(
        ".barOut, .barBottom",
        { y: 200, opacity: 0, rotate: 20 },
        { y: 0, opacity: 1, rotate: 0, duration: 0.6, ease: "power3.out" }
      );

      gsap.fromTo(
        ".barContact",
        { y: 200, opacity: 0, rotate: -20 },
        { y: 0, opacity: 1, rotate: 0, duration: 0.6, ease: "power3.out" }
      );

      gsap.fromTo(".menuText2", {
        y: 50,
      }, {
        y: 0,
        duration: 0.1,
        
      })

        gsap.fromTo(".menuText", {
        y: 0,
      }, {
        y: -50,
        duration: 0.1,
        
      })
    } else {
      // CLOSE animation
      gsap.to(".barOut, .barBottom", {
        y: 200,
        opacity: 0,
        rotate: 20,
        duration: 0.4,
        ease: "power3.in",
      });

      gsap.to(".barContact", {
        y: 200,
        opacity: 0,
        rotate: -20,
        duration: 0.4,
        ease: "power3.in",
      });
        gsap.fromTo(".menuText2", {
        y: 0,
      }, {
        y: 50,
        duration: 0.1,
        
      })
          gsap.fromTo(".menuText", {
        y: -50,
      }, {
        y: 0,
        duration: 0.1,
        
      })
    }
  }, [menuOpen]);



  return (
    <section className='navBar'>
            <div className='navLogo'>AVARA</div>
            <div className='navContent'>
                <div className='bar'>
                    <div className='music'></div>
                    <div className='letsTalk'>
                        <div className="arrowTalk" ></div>
                        <div className='elementTalk'>Lets Talk</div>
                        <div className='dotTalkWrapper'>
                        <div className='dotTalk'></div>
                        </div>
                    </div>
                    <div className='menu' onClick={handleClick}>
                        <div className='menuText'>Menu</div>
                        <div className="menuText2">Close</div>
                        <div className='menuDotWrapper'>
                            <div className='menuDot'></div>
                            <div className='menuDot'></div>
                        </div>
                    </div>
                </div>
                <div className='barOut'>
                    <div className='navElementWrapper' id='navElementWrapper1'>
                        <div className='navElementBackground' id='navElementBackground1'></div>
                        <div className='navElement'>HOME</div>
                        <div className="arrow" id='arrow1'></div>
                        <div className='navElement2'>HOME</div>
                    </div>
                    <div className='navElementWrapper' id='navElementWrapper2'>
                        <div className='navElementBackground' id='navElementBackground2'></div>
                        <div className='navElement'>ABOUT US</div>
                        <div className="arrow" id='arrow2'></div>
                        <div className='navElement2'>ABOUT US</div>
                    </div>
                    <div className='navElementWrapper' id='navElementWrapper3'>
                        <div className='navElementBackground' id='navElementBackground3'></div>
                        <div className='navElement'>PROJECTS</div>
                        <div className="arrow" id='arrow3'></div>
                        <div className='navElement2'>PROJECTS</div>
                    </div>
                    <div className='navElementWrapper' id='navElementWrapper4'>
                        <div className='navElementBackground' id='navElementBackground4'></div>
                        <div className='navElement'>CONTACT</div>
                        <div className="arrow" id='arrow4'></div>
                        <div className='navElement2'>CONTACT</div>
                    </div>
                </div>
                <div className='barContact'></div>
                <div className='barBottom'></div>
            </div>
            <div className='navSpacer'></div>
    </section>
  )
}


export default NavBar