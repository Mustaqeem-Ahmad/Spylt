import React from "react";
import heroImg from "/public/images/static-img.png";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import herovid from "/public/videos/herovid.mp4"

const HeroSection = () => {
 
useGSAP(()=>{
  const titleSplit= SplitText.create(".hero-title",{
    type:"chars"
  })
  const tl = gsap.timeline({
    delay:3,
  })

  tl.to(".hero-content",{
    opacity:1,
    ease:"power1.inOut",
    y:0,
    duration:1,
  }).to(".hero-text-scroll",{
    
    clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    ease:"circ.out"
  },"-=0.5").from(titleSplit.chars,{
    yPercent:200,
    stagger:0.03,
    ease:"power2.out"
  },"-=0.5");

const heroTl= gsap.timeline({
  scrollTrigger:{
    trigger:".hero-container",
    
    start:"1% top",
    end: "bottom top",
    scrub:true,
  }
})
heroTl.to(".hero-container",{
  rotate:7,
  scale: 0.9,
  yPercent:30,
  ease:"power1.inOut"
})
})

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        <video src={herovid} muted autoPlay  className="w-full absolute bottom-0 left-1/2 -translate-x-1/2 h-full object-cover"></video>
        {/* <img
          src={heroImg}
          alt="heroImg"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto md:scale-100 scale-80"
        /> */}
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freeking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Caffeine</h1>
            </div>
          </div>
          <h2>
              Live life to the fullest with SPYLT: Shatter boredom and embrance
              your inner kid with every deliciously smooth chug.
          </h2>
          <div 
           className="hero-button  ">
            <p>Chug a Spylt</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
