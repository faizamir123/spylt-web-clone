import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const HeroSection = () => {
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });
  const videoRef = useRef();
  const heroRef = useRef();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { isDesktop: "(min-width: 1025px)", isTablet: "(max-width: 1024px)" },
        (context) => {
          let { isDesktop, isTablet } = context.conditions;
          const hero = heroRef.current;
          const titleSplit = SplitText.create(".hero-title", {
            type: "chars",
          });

          const tl = gsap.timeline({
            // delay: 1,
          });
          tl.to(".hero-content", {
            opacity: 1,
            y: 0,
            ease: "power1.inOut",
          })
            .to(
              ".hero-text-scroll",
              {
                duration: 1,
                clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%",
                ease: "circ.out",
              },
              "-=0.5",
            )
            .from(
              titleSplit.chars,
              {
                yPercent: 200,
                stagger: 0.02,
                ease: "power2.out",
              },
              "-=0.5",
            );
          const heroTl = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: isDesktop ? "+=200%" : "1% top",
              end: isDesktop ? "+=100%" : "bottom top",
              scrub: true,
            },
          });
          heroTl.to(hero, {
            rotate: 7,
            scale: 0.9,
            yPercent: 30,
            ease: "power1.inOut",
          });
          if (isDesktop) {
            const videoTl = gsap.timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "+=200%",
                scrub: true,
                pin: true,
              },
            });
            const video = videoRef.current;
            video.onloadedmetadata = () => {
              videoTl.to(video, {
                currentTime: video.duration,
                ease: "none",
              });
            };
          }
        },
      );
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    {
      dependencies: [isTablet],
      revertOnUpdate: true,
      scope: heroRef,
    },
  );
  return (
    <section className="bg-main-bg">
      <div ref={heroRef} className="hero-container">
        {isTablet ? (
          <div>
            <img
              src="/images/hero-bg.png"
              alt="hero-bg"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 size-full object-cover scale-100 md:scale-150"
            />
            <img
              src="/images/hero-img.png"
              alt="hero-img"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150"
            />
          </div>
        ) : (
          <video
            ref={videoRef}
            src="/videos/hero-bg.mp4"
            // autoPlay
            playsInline
            muted
            className="absolute bottom-0 h-full object-cover"
          ></video>
        )}
        {/* <img
          src="/images/static-img.png"
          alt="static-img"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150"
        /> */}
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Caffeine</h1>
            </div>
          </div>
          <h2 className="">
            Live life to the fullest with SPYLT: Shatter boredom and embrace
            your inner kid with every deliciously smooth chug.
          </h2>
          <div className="hero-button">
            <p>chug a SPYLT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
