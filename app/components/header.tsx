import React from "react";
import Container from "@/app/components/container";

function Header() {
  return (
    <section className="fixed left-0 right-0 z-50">
      <Container className="flex justify-between items-center backdrop-blur-md bg-zinc-800/20 h-16 mt-4 rounded-full border border-zinc-800">
        <h1 className="font-bold">Kartik Kumar</h1>
        <button className=" bg-white text-black px-4 py-1.5 rounded-full text-sm">
          Contact Me
        </button>
      </Container>
    </section>
  );
}

export default Header;
