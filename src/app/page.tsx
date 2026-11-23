import Hero              from "@/components/sections/Hero";
import Stats             from "@/components/sections/Stats";
import AboutUs           from "@/components/sections/AboutUs";
import Leaderboard       from "@/components/sections/Leaderboard";
import VisionMission     from "@/components/sections/VisionMission";
import AcademicsPrograms from "@/components/sections/AcademicsPrograms";
import PatronsMessage    from "@/components/sections/PatronsMessage";
import PrincipalMessage  from "@/components/sections/PrincipalMessage";
import AdmissionProcess  from "@/components/sections/AdmissionProcess";
import StudentActivities from "@/components/sections/StudentActivities";
import Testimonials      from "@/components/sections/Testimonials";
import Notices           from "@/components/sections/Notices";
import Gallery           from "@/components/sections/Gallery";
import Contact           from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <AboutUs />
      <Leaderboard />
      <VisionMission />
      <AcademicsPrograms />
      <PatronsMessage />
      <PrincipalMessage />
      <AdmissionProcess />
      <StudentActivities />
      <Testimonials />
      <Notices />
      <Gallery />
      <Contact />
    </main>
  );
}
