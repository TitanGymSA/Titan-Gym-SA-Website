import { type ReactNode, useEffect } from "react";

function FittedHeadline({ label, viewBox, children }: { label: string; viewBox: string; children: ReactNode }) {
  useEffect(() => {
    window.dispatchEvent(new Event("titan-headline-ready"));
  }, []);

  return (
    <>
      <span className="visually-hidden">{label}</span>
      <svg className="hero-headline-art" data-titan-headline="" viewBox={viewBox} aria-hidden="true" focusable="false">
        {children}
      </svg>
    </>
  );
}

export function HomeHeadline() {
  return (
    <h1>
      <FittedHeadline label="Make feeling good part of your routine" viewBox="0 0 640 234">
        <text data-word="make" x="2" y="29" fontSize="36">MAKE</text>
        <text data-word="feeling" x="0" y="120" fontSize="120">FEELING</text>
        <text data-word="good" x="420" y="89" fontSize="80">GOOD</text>
        <text data-word="connector" x="425" y="119" fontSize="30">PART OF YOUR</text>
        <text data-word="routine" x="0" y="230" fontSize="140">ROUTINE</text>
      </FittedHeadline>
    </h1>
  );
}

export function MembershipHeadline() {
  return (
    <FittedHeadline label="Membership options. Choose how you train" viewBox="0 0 515 284">
      <text data-word="membership" x="1" y="24" fontSize="30">MEMBERSHIP</text>
      <text data-word="options" x="0" y="105.3" fontSize="100">OPTIONS</text>
      <text data-word="choose" x="353" y="66.22" fontSize="51.15">CHOOSE</text>
      <text data-word="connector" x="357.03" y="105.88" fontSize="41.71">HOW YOU</text>
      <text data-word="train" x="0" y="283.88" fontSize="219.72">TRAIN</text>
    </FittedHeadline>
  );
}
