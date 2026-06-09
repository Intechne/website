import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Apps from './Frontend/Frontend';
import Whowe from './WhoWeAre/WhoWe';
import Foundation from './FoundationDeed/FoundationDeed'
import OurHistory from "./History/History";
import Team from "./Team/OurTeam";
import PressPages from "./BroadcastRoom/Brondcast";
import Locations from "./Location/Location";
import Corporate from "./CorporateIdentity/Corporate";
import Faqs from "./FAQ/Faq";
import Publication from "./Publications/Publications";
import NewsH from "./News/News";
import ContactPages from "./ContactPage/ContactPage";
import Projects from "./Project/Projects";
import Projects2 from "./Project/Projects2";
import Projects3 from "./Project/Projects3";
import Projects4 from "./Project/Projects4";
import Projects5 from "./Project/Projects5";
import Projects6 from "./Project/Projects6";
import Projects7 from "./Project/Projects7";
import Projects8 from "./Project/Projects8";
import Projects9 from "./Project/Projects9";
import Projects10 from "./Project/Projects10";
import Projects11 from "./Project/Projects11";
import VolunteerSections from "./VolunteerSection/VolunteerSection";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Apps />  {/* Main and Mainpage components rendered here */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/biz-kimiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Whowe />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },

  {
    path: "/tr/hakkimizda/vakif-senedimiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Foundation />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },

  
  {
    path: "/tr/hakkimizda/tarihcemiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <OurHistory />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/ekibimiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Team />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },

  {
    path: "/tr/hakkimizda/basin-kiti",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <PressPages />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/merkezimiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Locations />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/kurumsal-kimlik",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Corporate />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/sss",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Faqs />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/hakkimizda/yayinlarimiz",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Publication />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },

  {
    path: "/tr/haberler",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <NewsH />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  
  {
    path: "/tr/iletisim",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <ContactPages />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/teknofest",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/t3-ai",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects2 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/deneyap-turkiye",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects3 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/deneyap",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects4 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/deneyap-kart",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects5 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/bilim-turkiye",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects6 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/kesif-kampusu",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects7 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/t3-girisim-merkezi",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects8 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/t3-akademi",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects9 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/ozdemir-bayraktar-milli-teknoloji-burs-programi",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects10 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/projelerimiz/teknolojinin-milli-takimlari-destek-programi",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <Projects11 />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },
  {
    path: "/tr/gonullu-ol",  // Adjusted path for "Biz Kimiz"
    element: (
      <>
        <VolunteerSections />  {/* Header and Footer will be included within Whowe */}
      </>
    ),
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
