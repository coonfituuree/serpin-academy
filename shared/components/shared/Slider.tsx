"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Container } from "./Container";
import { ChevronRight, ChevronLeft } from "lucide-react";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Slider({ className, children }: Props) {
  const slides = ["/slider-content1.png", "/slider-content2222.png"];
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <Container className="relative">
      <Image
        src={slides[current]}
        alt=""
        width={1280}
        height={380}
        className="w-7xl rounded-4xl transition-all duration-300"
      />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-2 rounded-full transition ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          onClick={prev}
          className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer bg-[#242424] hover:bg-[#2e2e2e] transition">
          <ChevronLeft size={18} color="white"/>
        </button>

        <button
          onClick={next}
          className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer bg-[#242424] hover:bg-[#2e2e2e] transition">
          <ChevronRight size={18} color="white"/>
        </button>
      </div>
    </Container>
  );
}
