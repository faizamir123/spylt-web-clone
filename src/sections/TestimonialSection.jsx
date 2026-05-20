import { useRef } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "gsap/all";
import { useMediaQuery } from "react-responsive";

const TestimonialSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const vdRef = useRef([]);
  const testimonialRef = useRef();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const testimonial = testimonialRef.current;
      mm.add(
        {
          isDesktop: "(min-width: 769px)",
          isMobile: "(max-width: 768px)",
        },
        (context) => {
          let { isDesktop, isMobile } = context.conditions;
          gsap.set(testimonial, {
            marginTop: isDesktop ? "-140vh" : "0",
          });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: testimonial,
              start: "top bottom",
              end: "200% top",
              scrub: 1,
            },
          });

          tl.to(".first-title", {
            xPercent: 70,
          })
            .to(
              ".second-title",
              {
                xPercent: 25,
              },
              "<",
            )
            .to(
              ".third-title",
              {
                xPercent: -50,
              },
              "<",
            );

          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: testimonial,
              start: "10% top",
              end: "200% top",
              scrub: 1.5,
              pin: true,
            },
          });

          pinTl.from(".vd-card", {
            yPercent: 150,
            stagger: 0.2,
            ease: "power1.inOut",
          });
        },
      );
      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    {
      dependencies: [isMobile],
      revertOnUpdate: true,
      scope: testimonialRef,
    },
  );

  const handlePlay = (index) => {
    const video = vdRef.current[index];
    video.play();
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];
    video.pause();
  };

  return (
    <section ref={testimonialRef} className="testimonials-section">
      <div className="absolute size-full flex flex-col items-center pt-[5vw]">
        <h1 className="text-black first-title">What's</h1>
        <h1 className="text-light-brown second-title">Everyone</h1>
        <h1 className="text-black third-title">Talking</h1>
      </div>

      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation} ${card.rotation}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            ></video>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
