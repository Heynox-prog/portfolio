"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import Header from "@/app/components/layouts/header";
import Footer from "@/app/components/layouts/footer";
import Experiences from "@/app/components/cards/cv/Experiences";
import Training from "@/app/components/cards/cv/Training";
import Background from "@/app/components/layouts/background";
// import PDFViewer from "@/app/components/layouts/PDFViewer";

export default function Cv() {
  const [isMenuOpen, setIsOpenMenu] = useState(false);
  const [isFrameOpen, setIsFrameOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isNotEnable, setIsNotEnable] = useState(false);

  const [activeSection, setActiveSection] = useState("experiences");

  const sections = [
    {
      id: "experiences",
      label: "Mes expériences",
    },
    {
      id: "formations",
      label: "Mes formations",
    },
    {
      id: "competences",
      label: "Mes compétences",
    },
    {
      id: "languages",
      label: "Langages",
    },
    {
      id: "coordinates",
      label: "Coordonnées",
    },
  ];

  useEffect(() => {
    if (isMenuOpen === true || isNavOpen === true) {
      document.body.style.overflow = "hidden";
    }
  })

  return (
    <>
      <Header />
      <Background />

      <main className="flex flex-col gap-5 p-8 pt-22 max-w-300 mx-auto max-md:px-4">
        <h1 className="font-extrabold text-5xl">Mon CV</h1>
        <div className="relative flex flex-wrap gap-10 max-md:gap-5">
          <button
            className="relative z-11 text-xl cursor-pointer p-2 px-4 rounded-xl rounded-br-[22.5px] border-2 bg-(--color-bg) transition-all duration-300 border-(--color-border) hover:border-(--color-text) hover:rounded-br-xl"
            onClick={() => {
              setIsOpenMenu(!isMenuOpen);
            }}
          >
            » Télécharger le CV
          </button>
          <button
            className="text-xl cursor-pointer p-2 px-4"
            onClick={() => {setIsNotEnable(true)}}
          >
            » Visualiser le CV
          </button>
          <div
            className={`absolute top-13 flex flex-col bg-(--color-bg) border-2 border-(--color-border) rounded-2xl w-max transition-all duration-300 ${isMenuOpen ? "translate-y-0 opacity-100 pointer-events-auto z-1000" : "translate-y-full opacity-0 pointer-events-none"}`}
          >
            <Link
              href="/files/cv/your_path.docx"
              className="py-3 pl-5 pr-10"
              download={true}
            >
              Télécharger en .docx
            </Link>
            <div className="w-full h-px bg-(--color-border)"></div>
            <Link
              href="/files/cv/your_path.pdf"
              className="py-3 pl-5 pr-10"
              download={true}
            >
              Télécharger en .pdf
            </Link>
          </div>
          <div
            className={`fixed top-0 left-0 w-full h-full ${isFrameOpen ? "z-1000" : "-1 hidden"}`}
          >
            <button
              className="peer absolute top-10 right-10 cursor-pointer z-1000 text-4xl text-black"
              onClick={() => {
                setIsFrameOpen(false);
              }}
            >
              ✘
            </button>
            <p className="absolute top-10 right-10 -translate-x-1/2 translate-y-1/2 p-1 text-[12px] bg-(--color-bg) border border-(--color-border) z-1000 opacity-0 transition-all duration-150 peer-hover:opacity-100">
              fermer le menu
            </p>
            {/* <PDFViewer /> */}
          </div>
        </div>
      </main>

      <div className="flex gap-5 p-8 pt-10 max-w-300 mx-auto max-md:px-4">
        <div className="h-auto sticky top-25 flex flex-col self-start gap-5 min-w-70 max-md:hidden">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className="flex items-center gap-5 text-left cursor-pointer"
            >
              <span
                className={`
                block h-px transition-all duration-300 origin-left
                ${
                  activeSection === section.id
                    ? "w-20 bg-(--color-text)"
                    : "w-10 bg-(--color-border)"
                }
              `}
              />

              <span
                className={`
                transition-colors duration-300
                ${
                  activeSection === section.id
                    ? "text-(--color-text)"
                    : "text-(--color-text-muted)"
                }
              `}
              >
                {section.label}
              </span>
            </button>
          ))}
        </div>
        <div className="flex-1">
          {activeSection === "experiences" && (
            <section>
              <h2 className="text-3xl font-bold mb-5 px-5 max-md:px-0">Mes expériences</h2>

              <div className="flex flex-col gap-5">
                {/* Experiences Cards here */}
                <Experiences
                  title=""
                  from=""
                  to=""
                  address=""
                  description=""
                  labels={[]}
                />
              </div>
            </section>
          )}

          {activeSection === "formations" && (
            <section>
              <h2 className="text-3xl font-bold mb-5 px-5 max-md:px-0">Mes formations</h2>

              <div className="flex flex-col gap-5">
                {/* Training Cards here */}
                <Training
                  name=""
                  from=""
                  experiences={[]}
                  description=""
                  labels={[]}
                />
              </div>
            </section>
          )}

          {activeSection === "competences" && (
            <section>
              <h2 className="text-3xl font-bold mb-5 px-5 max-md:px-0">Mes compétences</h2>
            </section>
          )}

          {activeSection === "languages" && (
            <section>
              <h2 className="text-3xl font-bold mb-5 px-5 max-md:px-0">Langages</h2>
            </section>
          )}

          {activeSection === "coordinates" && (
            <section>
              <h2 className="text-3xl font-bold mb-5 px-5 max-md:px-0">Coordonnées</h2>

              <ul className="flex flex-col gap-2.25">
                <li>
                  <span></span>
                  <span></span>
                </li>
              </ul>
            </section>
          )}
        </div>
      </div>

      <div>
        <button className="group flex gap-2 justify-center fixed bottom-0 left-0 w-full py-5 cursor-pointer border-t-2 border-(--color-border) bg-(--color-bg) text-xl font-bold z-12 md:hidden" onClick={() => {setIsNavOpen(!isNavOpen)}}>
          <span className="transition-transform duration-300 group-hover:-rotate-90">»</span>
          <span className="transition-transform duration-300 group-hover:-translate-y-1">Navigation</span>
        </button>
        <div className={`fixed bottom-0 left-0 p-8 bg-(--color-bg) transition-all duration-300 w-full min-h-1/2 z-11 border-t-4 border-(--color-border) ${isNavOpen ? "translate-y-0" : "translate-y-full"}`}>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className="flex items-center gap-5 text-left cursor-pointer"
            >
              <span
                className={`
                block h-px transition-all duration-300 origin-left
                ${
                  activeSection === section.id
                    ? "w-20 bg-(--color-text) scale-100"
                    : "w-20 bg-(--color-border) scale-75"
                }
              `}
              />

              <span
                className={`
                transition-colors duration-300
                ${
                  activeSection === section.id
                    ? "text-(--color-text)"
                    : "text-(--color-text-muted)"
                }
              `}
              >
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`${isMenuOpen ? "fixed top-0 left-0 w-screen h-screen bg-[rgba(0,0,0,0.45)] z-10" : ""} ${isNavOpen ? "fixed top-0 left-0 w-screen h-screen bg-[rgba(0,0,0,0.45)] z-10" : ""}`}
        onClick={() => {setIsOpenMenu(false); setIsNavOpen(false);}}
      ></div>

      {/* {setIsNotEnable(true) ?? (
        <NotEnable />
      )} */}

      <Footer />
    </>
  );
}
