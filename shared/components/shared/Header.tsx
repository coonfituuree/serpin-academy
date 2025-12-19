import React from "react";
import { Container } from "./Container";
import { cn } from "@/shared/lib/utils";
import Image from "next/image";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function Header({ className, children }: Props) {
  return (
    <header className={cn("", className)}>
      <Container className="flex items-center justify-between py-8">
        <div className="flex items-center justify-center gap-4">
          <Image src="/serpin-academy-logo.svg" alt="" width={44} height={44} />
          <div className="font-semibold">serpin.academy</div>
        </div>

        <div className="flex gap-12">
          <div className="">партнёрство</div>
          <div className="text-[#8A95A1]">помощь</div>
          <div className="text-[#8A95A1]">контакты</div>
        </div>

        <div className="flex items-center justify-center gap-6">
          <div className="flex relative items-center justify-center w-9 h-9 bg-white rounded-full">
            <Image src="/notification.svg" alt="" width={15} height={19} />
            <div className="absolute top-[80%] left-[70%] w-2 h-2 rounded-full bg-[#D74848]"></div>
          </div>

          <div className="flex items-center bg-white w-56 h-14 rounded-4xl px-4">
            <div className="flex items-center gap-4">
              <Image src="/pfp.png" alt="" width={36} height={36} />

              <div className="flex flex-col">
                <span className="text-sm font-medium">Ерасыл</span>
                <span className="text-xs font-medium text-[#666666]">
                  Пользователь
                </span>
              </div>
            </div>

            <Image
              src="/arrow-down.svg"
              alt=""
              width={11}
              height={6}
              className="ml-auto"
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
