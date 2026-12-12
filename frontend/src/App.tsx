import type { ComponentType } from "react";
import { Footer, Header } from "./components";
import { ArrowIcon } from "./Icons";
import { CareersPage, HomePage, JoinPage, MembershipPage } from "./pages";
import { TexasSportsAcademyPage } from "./TexasSportsAcademyPage";

export const routes: Record<string, { title: string; description: string; component: ComponentType }> = {
  "/": { title: "Titan Gym | Gym in Alamo Ranch, San Antonio", description: "A family-owned gym in Alamo Ranch, San Antonio. Explore open gym memberships, personal training, and our space. Stop by and say hi.", component: HomePage },
  "/membership": { title: "Membership Options & Coaching | Titan Gym", description: "Explore memberships, personal training, nutrition coaching, and bodybuilding coaching at Titan Gym in Alamo Ranch, San Antonio.", component: MembershipPage },
  "/join-now": { title: "Contact Titan Gym | Alamo Ranch, San Antonio", description: "Visit Titan Gym at 11720 Alamo Ranch Parkway, Suite 240 in San Antonio. Find our hours, phone number, email, and directions.", component: JoinPage },
  "/careers": { title: "Careers at Titan Gym | Alamo Ranch, San Antonio", description: "Interested in working at Titan Gym in Alamo Ranch, San Antonio? View listed roles and contact us about current availability.", component: CareersPage },
  "/texas-sports-academy": { title: "Texas Sports Academy | Titan Gym", description: "Explore student training at Titan Gym, learn about Texas Sports Academy Online, and plan your next steps with our parent guide.", component: TexasSportsAcademyPage },
};

export function App({ pathname }: { pathname: string }) {
  const Page = routes[pathname]?.component;
  const largerTypePage = ["/membership", "/texas-sports-academy", "/join-now"].includes(pathname);

  return (
    <>
      <Header pathname={pathname} />
      <main id="main-content" className={pathname === "/" ? "home-page" : largerTypePage ? "larger-type-page" : undefined} tabIndex={-1}>
        {Page ? <Page /> : <section className="not-found container"><p className="eyebrow">404</p><h1>We couldn't find that page.</h1><p>Head back to Titan Gym and keep moving.</p><a className="button-link button-link--solid" href="./index.html">Back to home <ArrowIcon direction="left" /></a></section>}
      </main>
      <Footer />
    </>
  );
}
