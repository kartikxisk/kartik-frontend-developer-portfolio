import React from "react";
import ProfileCard from "@/app/components/ui/profile-card-component";
import Particles from "@/app/components/ui/particles";
import Container from "@/app/components/container";
import TextType from "@/app/components/ui/texttype";

function Homepage() {
  return (
    <>
      <section>
        <Container>
          <div className="fixed h-screen inset-0">
            <Particles
              particleColors={["#ffffff", "#ffffff"]}
              particleCount={200}
              particleSpread={10}
              speed={0.1}
              particleBaseSize={100}
              moveParticlesOnHover={true}
              alphaParticles={false}
              disableRotation={false}
            />
          </div>
          <div className="min-h-screen flex flex-col justify-center items-center">
            <TextType
              className="mb-24 font-bold
              text-5xl md:text-7xl text-center"
              text={[
                "Building Scalable Application",
                "Create Impact In World",
                "Happy coding!",
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="_"
            />
            <ProfileCard
              className="w-fit h-fit"
              name="Kartik Kumar"
              title="Software Engineer"
              handle="kartikxisk"
              status="Online"
              contactText="Contact Me"
              avatarUrl="/person.png"
              grainUrl="/grain.webp"
              iconUrl="/iconpattern.png"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              // onContactClick={() => console.log("Contact clicked")}
            />
          </div>
          <div className="min-h-screen">

          </div>
        </Container>
      </section>
    </>
  );
}

export default Homepage;
