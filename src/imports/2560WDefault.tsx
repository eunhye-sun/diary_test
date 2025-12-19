import clsx from "clsx";

function ComponentBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Component 1">{children}</g>
      </svg>
    </div>
  );
}
type BackgroundBackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundBackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundBackgroundImageAndTextProps) {
  return (
    <div className={clsx("relative rounded-[4px] shrink-0 w-full", additionalClassNames)}>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[4px] py-[2px] relative w-full">
          <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[10px] text-nowrap">
            <p className="leading-[15px]">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText({ text, additionalClassNames = "" }: BackgroundImageAndTextProps) {
  return (
    <div className={clsx("bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[4px] relative", additionalClassNames)}>
      <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(10,10,10,0.8)] text-center text-nowrap">
        <p className="leading-[20px]">{text}</p>
      </div>
    </div>
  );
}
type ContainerBackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function ContainerBackgroundImageAndText({ text, additionalClassNames = "" }: ContainerBackgroundImageAndTextProps) {
  return (
    <div className={clsx("absolute content-stretch flex flex-col items-center px-0 py-[8px] top-0", additionalClassNames)}>
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[14px] text-center text-nowrap">
        <p className="leading-[20px]">{text}</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[20px] text-nowrap">
        <p className="leading-[28px]">감정일기</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] text-nowrap">
        <p className="leading-[20px]">홈</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[14px] text-nowrap">
        <p className="leading-[20px]">일기쓰기</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Nav">
      <Link1 />
      <Link2 />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[64px] max-w-[1536px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] px-[16px] py-0 relative size-full">
          <Link />
          <Nav />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="backdrop-blur-sm backdrop-filter bg-[rgba(255,255,255,0.6)] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-px pt-0 px-[512px] relative w-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0a0a0a] text-[30px] text-center w-full">
        <p className="leading-[36px]">나의 감정 일기</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Apple_SD_Gothic_Neo:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#737373] text-[16px] text-center w-full">
        <p className="leading-[24px]">하루의 감정을 기록하고, 마음을 돌아보세요</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container1 />
    </div>
  );
}

function Component() {
  return (
    <ComponentBackgroundImage>
      <path d="M10 12L6 8L10 4" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
    </ComponentBackgroundImage>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[36px]" data-name="Button">
      <Component />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Geist:SemiBold','Noto_Sans_KR:Bold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#0a0a0a] text-[24px] text-nowrap">
        <p className="leading-[32px]">2025년 12월</p>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <ComponentBackgroundImage>
      <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
    </ComponentBackgroundImage>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[36px]" data-name="Button">
      <Component1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Button />
      <Heading1 />
      <Button1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="1" additionalClassNames="pb-[93.14px] pl-[55.72px] pr-[55.73px]" />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[129.14px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="2" additionalClassNames="pb-[93.14px] pl-[54.16px] pr-[54.15px]" />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[258.28px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="3" additionalClassNames="pb-[93.14px] pl-[54.19px] pr-[54.18px]" />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[387.42px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="4" additionalClassNames="pb-[93.14px] pl-[54.16px] pr-[54.17px]" />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[516.56px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="5" additionalClassNames="pb-[93.14px] px-[54.08px]" />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[645.7px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="6" additionalClassNames="pb-[93.16px] pl-[54.11px] pr-[54.13px]" />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[774.84px] p-[2px] rounded-[10px] top-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="7" additionalClassNames="pb-[93.14px] pl-[54.84px] pr-[54.86px]" />
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="8" additionalClassNames="pb-[93.14px] pl-[54.19px] pr-[54.18px]" />
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[129.14px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="9" additionalClassNames="pb-[93.14px] px-[54.1px]" />
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[258.28px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="10" additionalClassNames="pb-[93.14px] pl-[51.08px] pr-[51.09px]" />
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[387.42px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="11" additionalClassNames="pb-[93.14px] px-[53.17px]" />
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[516.56px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="12" additionalClassNames="pb-[93.14px] px-[51.38px]" />
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[645.7px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container15 />
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="13" additionalClassNames="pb-[93.16px] px-[51.36px]" />
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[774.84px] p-[2px] rounded-[10px] top-[173.16px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container16 />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="14" additionalClassNames="pb-[93.14px] px-[51.47px]" />
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="15" additionalClassNames="pb-[93.14px] px-[51.24px]" />
    </div>
  );
}

function Button16() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[129.14px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container18 />
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="16" additionalClassNames="pb-[93.14px] px-[51.36px]" />
    </div>
  );
}

function Button17() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[258.28px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="17" additionalClassNames="pb-[93.14px] pl-[52.02px] pr-[52.03px]" />
    </div>
  );
}

function Button18() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[387.42px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="18" additionalClassNames="pb-[93.14px] px-[51.49px]" />
    </div>
  );
}

function Button19() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[516.56px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="20" additionalClassNames="pb-[93.16px] pl-[49.52px] pr-[49.51px]" />
    </div>
  );
}

function Button20() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[774.84px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container22 />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="21" additionalClassNames="pb-[93.14px] px-[51.31px]" />
    </div>
  );
}

function Button21() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container23 />
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="22" additionalClassNames="pb-[93.14px] px-[49.74px]" />
    </div>
  );
}

function Button22() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[129.14px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="23" additionalClassNames="pb-[93.14px] px-[49.92px]" />
    </div>
  );
}

function Button23() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[258.28px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container25 />
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="24" additionalClassNames="pb-[93.14px] px-[49.92px]" />
    </div>
  );
}

function Button24() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[387.42px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="25" additionalClassNames="pb-[93.14px] pl-[49.66px] pr-[49.67px]" />
    </div>
  );
}

function Button25() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[516.56px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="26" additionalClassNames="pb-[93.14px] px-[49.78px]" />
    </div>
  );
}

function Button26() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[645.7px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container28 />
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="27" additionalClassNames="pb-[93.16px] px-[50.55px]" />
    </div>
  );
}

function Button27() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[774.84px] p-[2px] rounded-[10px] top-[431.47px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container29 />
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="28" additionalClassNames="pb-[93.14px] pl-[49.77px] pr-[49.78px]" />
    </div>
  );
}

function Button28() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 p-[2px] rounded-[10px] top-[560.63px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container30 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="29" additionalClassNames="pb-[93.14px] pl-[49.69px] pr-[49.68px]" />
    </div>
  );
}

function Button29() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[129.14px] p-[2px] rounded-[10px] top-[560.63px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container31 />
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="30" additionalClassNames="pb-[93.14px] px-[49.47px]" />
    </div>
  );
}

function Button30() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[258.28px] p-[2px] rounded-[10px] top-[560.63px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container32 />
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <BackgroundImageAndText text="31" additionalClassNames="pb-[93.14px] px-[51.35px]" />
    </div>
  );
}

function Button31() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[387.42px] p-[2px] rounded-[10px] top-[560.63px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="min-w-[117.13999938964844px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center min-w-[inherit] pb-[51.14px] pt-[4px] px-[4px] relative">
        <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#0a0a0a] text-[14px] text-center text-nowrap">
          <p className="leading-[20px]">19</p>
        </div>
        <BackgroundBackgroundImageAndText text="ㅇㅇㅇㅇ" additionalClassNames="bg-[#05df72]" />
        <BackgroundBackgroundImageAndText text="ㅁㄴㅇㄹㅂ..." additionalClassNames="bg-[#c27aff]" />
      </div>
    </div>
  );
}

function Button32() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[645.7px] p-[2px] rounded-[10px] top-[302.31px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(10,10,10,0.3)] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container34 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[681.77px] relative shrink-0 w-full" data-name="Container">
      <ContainerBackgroundImageAndText text="일" additionalClassNames="left-0 right-[774.86px]" />
      <ContainerBackgroundImageAndText text="월" additionalClassNames="left-[129.14px] right-[645.72px]" />
      <ContainerBackgroundImageAndText text="화" additionalClassNames="left-[258.28px] right-[516.58px]" />
      <ContainerBackgroundImageAndText text="수" additionalClassNames="left-[387.42px] right-[387.44px]" />
      <ContainerBackgroundImageAndText text="목" additionalClassNames="left-[516.56px] right-[258.3px]" />
      <ContainerBackgroundImageAndText text="금" additionalClassNames="left-[645.7px] right-[129.16px]" />
      <ContainerBackgroundImageAndText text="토" additionalClassNames="left-[774.84px] right-0" />
      <div className="absolute aspect-[121.14/121.14] left-0 right-[774.86px] top-[44px]" data-name="Rectangle" />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
      <Button8 />
      <Button9 />
      <Button10 />
      <Button11 />
      <Button12 />
      <Button13 />
      <Button14 />
      <Button15 />
      <Button16 />
      <Button17 />
      <Button18 />
      <Button19 />
      <Button20 />
      <Button21 />
      <Button22 />
      <Button23 />
      <Button24 />
      <Button25 />
      <Button26 />
      <Button27 />
      <Button28 />
      <Button29 />
      <Button30 />
      <Button31 />
      <Button32 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[896px] relative shrink-0 w-[896px]" data-name="Container">
      <Container3 />
      <Container35 />
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center max-w-[1536px] px-[16px] py-[32px] relative shrink-0 w-[1536px]" data-name="Main">
      <Container2 />
      <Container36 />
    </div>
  );
}

export default function Component2560WDefault() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[265.23px] pt-0 px-0 relative size-full" data-name="2560w default" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(18, 18, 18) 0%, rgb(18, 18, 18) 100%)" }}>
      <Header />
      <Main />
    </div>
  );
}