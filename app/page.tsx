import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Courses from "./Components/Courses";
import Enroll from "./Components/Enroll";
import Footer from "./Components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <Enroll />
      <Footer />
    </>
  );
}