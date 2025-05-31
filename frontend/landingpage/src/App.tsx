import NavBar from "./components/NavBar";
import LandingSection from "./components/LandingSection";
import Shopping from "./components/Shopping";
import Tryon from "./components/Tryon";
import QandA from "./components/QandA";
import { Footer } from "./components/ui/footer";
import { Hexagon, Github, Twitter } from "lucide-react";

const App = () => {
  return (
    <div>
      <NavBar />
      <LandingSection />
      <Tryon />
      <Shopping />
      <QandA />
      <Footer
        logo={<Hexagon className="h-10 w-10" />}
        brandName="Tapdoanmlt"
        socialLinks={[
          {
            icon: <Twitter className="h-5 w-5" />,
            href: "https://twitter.com",
            label: "Twitter",
          },
          {
            icon: <Github className="h-5 w-5" />,
            href: "https://github.com",
            label: "GitHub",
          },
        ]}
        mainLinks={[
          { href: "/products", label: "Products" },
          { href: "/about", label: "About" },
          { href: "/blog", label: "Blog" },
          { href: "/contact", label: "Contact" },
        ]}
        legalLinks={[
          { href: "/privacy", label: "Privacy" },
          { href: "/terms", label: "Terms" },
        ]}
        copyright={{
          text: "© 2024 Awesome Corp",
          license: "All rights reserved",
        }}
      />
    </div>
  );
};

export default App;
