import FooterPge from "@/features/products/components/Footer";
import HeaderPage from "@/features/products/components/Header";
import MainPage from "@/features/products/components/Main";
import NavPage from "@/features/products/components/Nav";

export default function Home() {
  return (
    <>
      <NavPage />
      <HeaderPage />
      {/* Main Content Area  */}
      <MainPage />
      <FooterPge />
    </>
  );
}
