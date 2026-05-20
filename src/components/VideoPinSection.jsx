import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const VideoPinSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const vdPinRef = useRef();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const vdPin = vdPinRef.current;

      mm.add({ isDesktop: "(min-width: 769px)" }, (context) => {
        let { isDesktop } = context.conditions;
        if (isDesktop) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: vdPin,
              start: "-15% top",
              end: "200% top",
              scrub: 1.5,
              pin: true,
            },
          });

          tl.to(".video-box", {
            clipPath: "circle(100% at 50% 50%)",
            ease: "power1.inOut",
          });
        }
      });
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    {
      dependencies: [isMobile],
      revertOnUpdate: true,
      scope: vdPinRef,
    },
  );
  return (
    <section ref={vdPinRef} className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video
          src="/videos/pin-video.mp4"
          playsInline
          muted
          loop
          autoPlay
        ></video>
        <div className="abs-center md:scale-100 scale-200">
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="/images/play.svg"
              alt=""
              className="size-[3vw] ml-[.5vw]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;
