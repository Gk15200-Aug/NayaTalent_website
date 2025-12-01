import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { useInView } from "react-intersection-observer";
import hiringIcon from "./assets/hiring.png";
import contractIcon from "./assets/contract.png";
import advisoryIcon from "./assets/advisory.png";


/* ------------ FADE-UP SCROLL REVEAL ------------ */

const FadeUp = ({ children, delay = 0 }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
};

/* ------------ BACKGROUND PARTICLES ------------ */

const Particles = () => {
  const particleArray = Array.from({ length: 40 });

  return (
    <ParticleWrapper>
      {particleArray.map((_, i) => (
        <Particle
          key={i}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
            opacity: 0.2 + Math.random() * 0.4,
          }}
        />
      ))}
    </ParticleWrapper>
  );
};

/* ------------ 3D TILT CARD ------------ */

const TiltCard = ({ children }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;

    setTilt({ x, y });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      animate={{
        rotateX: tilt.y,
        rotateY: -tilt.x,
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedIcon = ({ src }) => (
  <motion.img
    src={src}
    alt=""
    style={{ width: 60, height: 60, marginBottom: 15 }}
    animate={{
      y: [0, -8, 0],
      rotate: [0, 2, -2, 0],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

/* ------------ MAIN APP ------------ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [navScrolled, setNavScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", updateScrollProgress);

    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleParallax = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to +1
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x, y });
  };

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <Page
      onMouseMove={(e) => {
        handleMouseMove(e);
        handleParallax(e);
      }}
    >
      <ScrollProgress style={{ width: `${scrollProgress}%` }} />

      <AnimatedBackground />
      <GlowOverlay />
      <CursorBlob style={{ left: cursorPos.x, top: cursorPos.y }} />
      <Particles />

      {/* NAVBAR */}
      <Navbar className={navScrolled ? "scrolled" : ""}>
        <Logo>
          Naya<span>Talent</span>
        </Logo>

        <NavLinks>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#testimonials">Reviews</a>
          <HireButton>Get Started</HireButton>
        </NavLinks>

        {/* Mobile Menu Button */}
        <MobileMenuButton onClick={() => setMenuOpen(true)}>☰</MobileMenuButton>
      </Navbar>

      {/* Slide-in Mobile Menu */}
      {menuOpen && (
        <>
          <Backdrop onClick={() => setMenuOpen(false)} />

          <MobileMenu
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
          >
            <CloseButton onClick={() => setMenuOpen(false)}>×</CloseButton>

            <MobileNavLinks>
              <a onClick={() => setMenuOpen(false)} href="#services">
                Services
              </a>
              <a onClick={() => setMenuOpen(false)} href="#process">
                Process
              </a>
              <a onClick={() => setMenuOpen(false)} href="#testimonials">
                Reviews
              </a>
              <MobileHireButton>Get Started</MobileHireButton>
            </MobileNavLinks>
          </MobileMenu>
        </>
      )}

      {/* HERO */}
      <Hero>
        <ShapesWrapper>
          <FloatingCircle
            style={{
              transform: `translate(${parallax.x * 25}px, ${parallax.y * 25}px)`,
            }}
          />
          <FloatingCircle2
            style={{
              transform: `translate(${parallax.x * -35}px, ${parallax.y * -35}px)`,
            }}
          />
          <FloatingSquare
            style={{
              transform: `translate(${parallax.x * 15}px, ${parallax.y * -15}px)`,
            }}
          />
        </ShapesWrapper>

        <motion.div
          style={{
            transform: `translate(${parallax.x * 10}px, ${parallax.y * 10}px)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <HeroTitle>
            Hire Exceptional Talent <span>Faster.</span>
          </HeroTitle>

          <HeroSubtitle>
            NayaTalent connects companies with highly vetted, job-ready
            professionals using intelligent matching + human expertise.
          </HeroSubtitle>

          <HeroButtons>
            <PrimaryButton>Hire Talent</PrimaryButton>
            <SecondaryButton>I’m a Candidate</SecondaryButton>
          </HeroButtons>
        </motion.div>

        <motion.div
          style={{
            transform: `translate(${parallax.x * -15}px, ${parallax.y * -15}px)`,
          }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <TiltCard>
            <Card>
              <h4>Candidate Match Preview</h4>
              <RoleTitle>Senior React Developer</RoleTitle>
              <RoleInfo>5+ yrs • Bengaluru</RoleInfo>

              <Skills>
                {["React", "JS", "Node", "Design", "Leadership"].map((s) => (
                  <Skill key={s}>{s}</Skill>
                ))}
              </Skills>

              <Stats>
                <Stat>
                  <label>Match</label>
                  <span>92%</span>
                </Stat>
                <Stat>
                  <label>Screened</label>
                  <span>Yes</span>
                </Stat>
                <Stat>
                  <label>Shortlist</label>
                  <span>24 hrs</span>
                </Stat>
              </Stats>
            </Card>
          </TiltCard>
        </motion.div>
      </Hero>

      {/* SERVICES */}
      <Section id="services">
        <FadeUp>
          <Title>
            Our <span>Services</span>
          </Title>
        </FadeUp>

        <FadeUp delay={0.15}>
          <Cards>
            <TiltCard>
              <ServiceCard
                title="Permanent Hiring"
                desc="End-to-end recruitment with highly vetted candidates."
                icon={hiringIcon}
              />
            </TiltCard>
            <TiltCard>
              <ServiceCard
                title="Contract Staffing"
                desc="Flexible project-ready professionals on demand."
                icon={contractIcon}
              />
            </TiltCard>
            <TiltCard>
              <ServiceCard
                title="Talent Advisory"
                desc="Job mapping, salary insights & hiring strategy."
                icon={advisoryIcon}
              />
            </TiltCard>
          </Cards>
        </FadeUp>
      </Section>

      <WaveDivider>
        <Wave />
      </WaveDivider>

      {/* PROCESS */}
      <Section id="process">
        <FadeUp>
          <Title>
            How We <span>Work</span>
          </Title>
        </FadeUp>

        <FadeUp delay={0.15}>
          <Steps>
            {[
              "Understand Requirements",
              "Screen Candidates",
              "Shortlist",
              "Interview & Hire",
            ].map((t, i) => (
              <TiltCard key={i}>
                <Step>{t}</Step>
              </TiltCard>
            ))}
          </Steps>
        </FadeUp>
      </Section>

      <WaveDivider>
        <Wave />
      </WaveDivider>

      {/* TESTIMONIALS */}
      <Section id="testimonials">
        <FadeUp>
          <Title>
            What People <span>Say</span>
          </Title>
        </FadeUp>

        <FadeUp delay={0.15}>
          <Cards>
            <TiltCard>
              <Testimonial>
                “Amazing recruitment experience. Closed 2 hires in 3 weeks.”
              </Testimonial>
            </TiltCard>
            <TiltCard>
              <Testimonial>
                “They understand startup hiring deeply.”
              </Testimonial>
            </TiltCard>
            <TiltCard>
              <Testimonial>
                “Smooth process, landed my dream role.”
              </Testimonial>
            </TiltCard>
          </Cards>
        </FadeUp>
      </Section>

      <WaveDivider>
        <Wave />
      </WaveDivider>

      {/* CTA */}
      <CTA>
        <FadeUp>
          <Title>
            Ready to <span>Hire?</span>
          </Title>
        </FadeUp>

        <FadeUp delay={0.1}>
          <PrimaryButton>Contact Us</PrimaryButton>
        </FadeUp>
      </CTA>

      {/* FOOTER */}
      <Footer>
        © {new Date().getFullYear()} NayaTalent — All Rights Reserved.
      </Footer>
    </Page>
  );
}

/* ---------------- STYLED COMPONENTS ---------------- */

const mobile = "@media(max-width: 768px)";
const smallMobile = "@media(max-width: 480px)";

/* PAGE WRAPPER */

const Page = styled.div`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  color: white;
  font-family: "Inter", sans-serif;
`;

/* NAVBAR - GLASSMORPHIC FLOATING */

const Navbar = styled.nav`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 85%;
  max-width: 1250px;

  padding: 18px 35px;
  border-radius: 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  backdrop-filter: blur(18px);
  background: rgba(255, 255, 255, 0.07);

  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.35);

  z-index: 999;
  transition: 0.35s ease;

  &.scrolled {
    padding: 12px 30px;
    border-radius: 15px;
    background: rgba(255, 255, 255, 0.1);
  }

  ${mobile} {
    width: 92%;
    padding: 16px 20px;
  }
`;

const Logo = styled.div`
  font-size: 26px;
  font-weight: 700;

  span {
    color: #f8cf44;
  }

  ${mobile} {
    font-size: 22px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;

  a {
    color: #ccc;
    text-decoration: none;
    font-size: 14px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const HireButton = styled.button`
  background: #f8cf44;
  color: #000;
  padding: 10px 18px;
  border-radius: 25px;
  font-size: 14px;
  border: none;
  cursor: pointer;
  font-weight: 600;

  ${mobile} {
    padding: 8px 12px;
    font-size: 12px;
  }
`;

/* HERO */

const Hero = styled.section`
  position: relative;
  z-index: 2;
  transform: translateZ(0);

  padding: 140px 60px 100px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;

  ${mobile} {
    padding: 120px 20px 60px;
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
`;

const HeroTitle = styled.h1`
  font-size: 58px;
  font-weight: 800;
  line-height: 1.1;

  span {
    color: #f8cf44;
  }

  ${mobile} {
    font-size: 38px;
  }

  ${smallMobile} {
    font-size: 30px;
  }
`;

const HeroSubtitle = styled.p`
  color: #bbb;
  font-size: 18px;
  margin-top: 18px;
  max-width: 480px;

  ${mobile} {
    font-size: 16px;
    max-width: 100%;
  }
`;

const HeroButtons = styled.div`
  margin-top: 30px;
  display: flex;
  gap: 20px;

  ${mobile} {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const PrimaryButton = styled.button`
  background: #f8cf44;
  color: #000;
  padding: 14px 26px;
  border-radius: 30px;
  font-weight: 600;
  border: none;

  ${mobile} {
    padding: 12px 22px;
    font-size: 14px;
  }
`;

const SecondaryButton = styled.button`
  background: transparent;
  border: 1px solid #666;
  padding: 14px 26px;
  border-radius: 30px;
  color: white;

  ${mobile} {
    padding: 12px 22px;
    font-size: 14px;
  }
`;

/* HERO CARD */

const Card = styled.div`
  background: rgba(255, 255, 255, 0.08);
  padding: 28px;
  border-radius: 25px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0px 20px 50px rgba(0, 0, 0, 0.4);
  }

  ${mobile} {
    padding: 20px;
  }
`;

const RoleTitle = styled.h3`
  font-size: 20px;

  ${mobile} {
    font-size: 18px;
  }
`;

const RoleInfo = styled.p`
  color: #aaa;
  font-size: 14px;
`;

const Skills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 16px 0;
`;

const Skill = styled.span`
  padding: 6px 14px;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20px;
`;

const Stats = styled.div`
  display: flex;
  justify-content: space-between;

  ${mobile} {
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
  }
`;

const Stat = styled.div`
  text-align: center;

  label {
    font-size: 11px;
    color: #aaa;
  }

  span {
    display: block;
    font-size: 16px;
    font-weight: 700;
  }
`;

/* SECTIONS */

const Section = styled.section`
  padding: 100px 60px;

  ${mobile} {
    padding: 80px 20px;
  }
`;

const Title = styled.h2`
  font-size: 40px;
  font-weight: 800;
  margin-bottom: 40px;

  span {
    color: #f8cf44;
  }

  ${mobile} {
    font-size: 28px;
    text-align: center;
  }
`;

/* CARDS GRID */

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;

  ${mobile} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const ServiceCard = ({ title, desc, icon }) => (
  <ServiceDiv>
    <AnimatedIcon src={icon} />
    <h3>{title}</h3>
    <p>{desc}</p>
  </ServiceDiv>
);


const ServiceDiv = styled.div`
  background: rgba(255, 255, 255, 0.08);
  padding: 26px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0px 18px 40px rgba(0, 0, 0, 0.35);
  }

  ${mobile} {
    padding: 20px;
  }
`;

/* PROCESS STEPS */

const Steps = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;

  ${mobile} {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const Step = styled.div`
  background: rgba(255, 255, 255, 0.06);
  padding: 28px;
  border-radius: 20px;
  text-align: center;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0px 18px 40px rgba(0, 0, 0, 0.35);
  }

  ${mobile} {
    padding: 20px;
  }
`;

/* TESTIMONIALS */

const Testimonial = styled.div`
  background: rgba(255, 255, 255, 0.06);
  padding: 26px;
  border-radius: 20px;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0px 18px 40px rgba(0, 0, 0, 0.35);
  }

  ${mobile} {
    padding: 20px;
  }
`;

/* CTA */

const CTA = styled.div`
  padding: 120px 20px;
  text-align: center;

  ${mobile} {
    padding: 80px 20px;
  }
`;

/* FOOTER */

const Footer = styled.footer`
  text-align: center;
  padding: 30px;
  color: #999;
  font-size: 13px;
`;

/* MOBILE MENU */

const MobileMenuButton = styled.button`
  display: none;
  font-size: 26px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 998;
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 75%;
  background: #101520;
  padding: 25px;
  z-index: 999;
  border-left: 1px solid rgba(255, 255, 255, 0.1);

  @media (min-width: 769px) {
    display: none;
  }
`;

const CloseButton = styled.button`
  font-size: 32px;
  background: none;
  border: none;
  color: white;
  float: right;
  cursor: pointer;
`;

const MobileNavLinks = styled.div`
  margin-top: 60px;
  display: flex;
  flex-direction: column;
  gap: 25px;

  a {
    color: white;
    text-decoration: none;
    font-size: 20px;
    font-weight: 500;
  }
`;

const MobileHireButton = styled.button`
  background: #f8cf44;
  color: black;
  padding: 14px 18px;
  border-radius: 30px;
  font-size: 18px;
  border: none;
  margin-top: 20px;
  width: fit-content;
`;

/* FLOATING 3D SHAPES */

const ShapesWrapper = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
`;

const FloatingCircle = styled(motion.div)`
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #f8cf44, #d19e00);
  filter: blur(40px);
  opacity: 0.35;
  top: -40px;
  left: -80px;
  animation: float1 7s ease-in-out infinite alternate;

  @keyframes float1 {
    0% {
      opacity: 0.3;
    }
    100% {
      opacity: 0.5;
    }
  }

  @media (max-width: 768px) {
    width: 180px;
    height: 180px;
    top: -30px;
    left: -40px;
  }
`;

const FloatingCircle2 = styled(motion.div)`
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle at 70% 40%, #4d79ff, #001d6b);
  filter: blur(50px);
  opacity: 0.25;
  top: 160px;
  right: -120px;
  animation: float2 9s ease-in-out infinite alternate;

  @keyframes float2 {
    0% {
      opacity: 0.2;
    }
    100% {
      opacity: 0.4;
    }
  }

  @media (max-width: 768px) {
    width: 200px;
    height: 200px;
    top: 160px;
    right: -40px;
  }
`;

const FloatingSquare = styled(motion.div)`
  position: absolute;
  width: 180px;
  height: 180px;
  background: linear-gradient(135deg, #ff7eb3, #ff4d4d);
  opacity: 0.18;
  filter: blur(8px);
  border-radius: 20px;
  bottom: -60px;
  left: 40%;
  animation: rotate 12s linear infinite;

  @keyframes rotate {
    0% {
      transform: rotate(0deg) translateY(0px);
    }
    100% {
      transform: rotate(360deg) translateY(-40px);
    }
  }

  @media (max-width: 768px) {
    width: 110px;
    height: 110px;
    left: 30%;
  }
`;

/* BACKGROUND GRADIENT + GLOW + CURSOR BLOB */

const AnimatedBackground = styled.div`
  position: fixed;
  inset: 0;
  z-index: -2;
  background: linear-gradient(
    120deg,
    #0b0f1a,
    #141a2e,
    #192038,
    #10141f
  );
  background-size: 400% 400%;
  animation: gradientMove 25s ease infinite;

  @keyframes gradientMove {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

const GlowOverlay = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: radial-gradient(
    circle at 50% 20%,
    rgba(255, 255, 255, 0.06),
    transparent 60%
  );
`;

const CursorBlob = styled.div`
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  pointer-events: none;
  z-index: -1;

  background: radial-gradient(
    circle at 30% 30%,
    rgba(255, 206, 116, 0.7),
    rgba(255, 173, 65, 0.4),
    rgba(255, 153, 0, 0.15)
  );

  filter: blur(80px);
  transform: translate(-50%, -50%);
  transition: all 0.35s ease-out;

  @media (max-width: 768px) {
    display: none;
  }
`;

/* PARTICLES */

const ParticleWrapper = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
`;

const Particle = styled.div`
  position: absolute;
  width: 8px;
  height: 8px;
  background: rgba(255, 200, 100, 0.5);
  border-radius: 50%;
  filter: blur(2px);

  animation: floatUp linear infinite, fadeInOut 4s ease-in-out infinite;

  @keyframes floatUp {
    0% {
      transform: translateY(0px) translateX(0px);
    }
    100% {
      transform: translateY(-120px);
    }
  }

  @keyframes fadeInOut {
    0%,
    100% {
      opacity: 0;
    }
    50% {
      opacity: 0.5;
    }
  }
`;

/* WAVE DIVIDER */

const WaveDivider = styled.div`
  position: relative;
  height: 120px;
  overflow: hidden;
  margin-top: -1px;
`;

const Wave = styled.div`
  position: absolute;
  width: 200%;
  height: 200px;
  left: 0;
  top: 0;

  background: radial-gradient(
    circle at 50% 80%,
    rgba(255, 255, 255, 0.15),
    transparent 70%
  );

  animation: waveMove 10s linear infinite;

  @keyframes waveMove {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
`;

const ScrollProgress = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  background: linear-gradient(90deg, #f8cf44, #ff8a00);
  box-shadow: 0 0 10px rgba(255, 200, 80, 0.8);
  border-radius: 0 4px 4px 0;
  z-index: 9999;
  transition: width 0.15s ease-out;
`;

