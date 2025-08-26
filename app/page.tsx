import {
  HeaderGNB,
  HeroMainVisual,
  BeforeAfterGallery,
  HospitalIntro,
  StoryHighlight,
  MedicalSubjects,
  EstheticProsthetics,
  DoctorProfile,
  InfoAndFooter,
} from "./components/sections";

function LandingPage() {
  return (
    <main>
      <HeaderGNB />
      <HeroMainVisual />
      <BeforeAfterGallery />
      <HospitalIntro />
      <StoryHighlight />
      <MedicalSubjects />
      <EstheticProsthetics />
      <DoctorProfile />
      <InfoAndFooter />
    </main>
  );
}

export default function Page() {
  return <LandingPage />;
}
