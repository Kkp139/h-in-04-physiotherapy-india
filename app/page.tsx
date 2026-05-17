import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Conditions from "@/components/Conditions";
import TherapistProfiles from "@/components/TherapistProfiles";
import TreatmentProcess from "@/components/TreatmentProcess";
import EquipmentGallery from "@/components/EquipmentGallery";
import CorporateWellness from "@/components/CorporateWellness";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Conditions />
      <TherapistProfiles />
      <TreatmentProcess />
      <EquipmentGallery />
      <CorporateWellness />
      <Reviews />
      <FAQ />
      <BookingForm />
      <WhatsAppFloat />
      <Footer />
    </main>
  );
}
