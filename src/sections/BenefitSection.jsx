import React from "react";
import ClipPathTitle from "../components/ClipPathTitle";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import VideoPinSection from "../components/VideoPinSection";

const BenefitSection = () => {

useGSAP(()=>{
    const revealTl = gsap.timeline({
        delay:1.2,
        scrollTrigger:{
            trigger:".benefit-section",
            
            start:"top 50%",
            end:"top top",
            scrub:2,
            
        }
    })
    revealTl.to(".benefit-section .first-title",{
        duration:1,
        opacity:1,
        clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%",
        ease:"circ.out"
    }).to(".benefit-section .second-title",{
        duration:1,
        opacity:1,
        clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%",
        ease:"circ.out"
    }).to(".benefit-section .third-title",{
        duration:1,
        opacity:1,
        clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%",
        ease:"circ.out"
    }).to(".benefit-section .fourth-title",{
        duration:1,
        opacity:1,
        clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%",
        ease:"circ.out"
    })

})

  return (
    <section className="benefit-section">
      <div className=" pt-20 container mx-auto">
        <div className="col-center">
          <p>
            Unlock the Advantages: <br /> Explore the Key Benefits of Choosing
            SPYLT
          </p>
          <div className="mt-20 col-center">
            <ClipPathTitle
              title={"shelf stable"}
              color={"#faeade"}
              bg={"#c88e64"}
              className={"first-title"}
              borderColor={"#222123"}
            />
            <ClipPathTitle
              title={"protein + caffein"}
              color={"#222123"}
              bg={"#faeade"}
              className={"second-title"}
              borderColor={"#222123"}
            />
            <ClipPathTitle
              title={"infinitely recyclable"}
              color={"#faeade"}
              bg={"#7f3b2d"}
              className={"third-title"}
              borderColor={"#222123"}
            />
            <ClipPathTitle
              title={"lactose free"}
              color={"#2e2d2f"}
              bg={"#fed775"}
              className={"fourth-title"}
              borderColor={"#222123"}
            />
          </div>
          <div className="md:mt-0 mt-10 mb-10 ">
            <p>And much more...</p>
          </div>
        </div>
      </div>

      <div className="relative overlay-box">
         <VideoPinSection/>
      </div>
    </section>
  );
};

export default BenefitSection;
