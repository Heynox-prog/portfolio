import Image from "next/image";
import Link from "next/link";

import Header from "@/app/components/layouts/header";
import Footer from "@/app/components/layouts/footer";
import Background from "@/app/components/layouts/background";
import SkillInfoCard from "@/app/components/cards/SkillsInfo";
import SkillMathCard from "@/app/components/cards/SkillsMath";
import ProjectCard from "@/app/components/cards/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <Background />

      <section id="home" className="min-h-screen max-w-300 flex items-center justify-center p-8 pt-20 relative mx-auto max-md:px-4">
        <div className="w-full flex gap-24 items-center justify-between pr-5 max-lg:flex-col max-lg:items-center max-lg:pr-0">
          <div className="relative">
            <div className="relative w-full max-w-105 mx-auto aspect-3/4 max-lg:w-1/2">
              <div className="relative top-5 -left-5 border-l-2 border-t-2 border-(--color-accent) w-10 h-10"></div>
              <div className="relative w-full h-full border-2 border-(--color-border) bg-(var(--color-surface)) overflow-x-hidden before:absolute before:content-[''] before:top-0.5 before:left-0.5 before:right-0.5 before:bottom-0.5 before:bg-[linear-gradient(135deg,var(--color-accent)_10%,transparent_50%)] before:opacity-[0.1] before:z-1">
                <div className="w-full h-full flex items-center justify-center bg-[linear-gradient(135deg,var(--color-surface-light)_0%,var(--color-surface)_100%)]">
                  <Image
                    src="/your_image.jpg"
                    width={380}
                    height={520}
                    alt=""
                  />
                </div>
              </div>
              <div className="relative bottom-5 left-[calc(100%-20px)] border-r-2 border-b-2 border-(--color-accent) w-10 h-10"></div>
            </div>
          </div>

          <div className="flex flex-col gap-7">
            <h1 className="flex flex-col text-[3rem]/[1.1] font-light mb-6 tracking-[-0.02rem] max-lg:text-center">
              { /* title here */ }
              <strong className="font-semibold block bg-[linear-gradient(135deg,var(--color-accent-bright),var(--color-accent))] bg-clip-text text-transparent">
                { /* subtitle here */ }
              </strong>
            </h1>
            <p className="text-[1.3rem] text-(--color-text-muted) mb-8 max-lg:text-center">
              {"{ labels }"}
            </p>
            <p className="text-[1.1rem] text-(var(--color-text)) mb-12 max-w-135 max-lg:text-center">
              { /* description here */ }
            </p>
          </div>
        </div>
      </section>

      <section id="competences" className="py-32 max-md:px-4">
        <div className="max-w-300 mx-auto">
          <div className="mb-16">
            <div className="text-[0.9rem] text-(--color-accent)">01</div>
            <h2 className="text-[3rem] font-light mb-[0.1rem]">
              Mes Compétences
            </h2>
            <div className="w-20 h-0.5 bg-[linear-gradient(90deg,var(--color-accent),transparent)]"></div>
          </div>

          <h3 className="text-[1.8rem] font-semibold mb-6 text-(--color-accent-bright)">
            Développement
          </h3>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-12">
            { /* SkillInfoCard here */ }
            <SkillInfoCard
              title=""
              languages={[]}
              images={[
                {
                  src: "",
                  alt: "",
                },
              ]}
            />
          </div>

          <h3 className="text-[1.8rem] font-semibold mt-20 mb-6 text-(--color-accent-bright)">
            Mathématiques
          </h3>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-12">
            { /* SkillMathCard here */ }
            <SkillMathCard
              icon="x²"
              title="Algèbre"
              text={[]}
            />
          </div>
        </div>
      </section>

      <section id="services" className="py-32 max-md:px-4">
        <div className="max-w-300 mx-auto">
          <div className="mb-16">
            <div className="text-[0.9rem] text-(--color-accent)">02</div>
            <h2 className="text-[3rem] font-light mb-[0.1rem]">Mes Services</h2>
            <div className="w-20 h-0.5 bg-[linear-gradient(90deg,var(--color-accent),transparent)]"></div>
          </div>

          <div className="grid grid-cols-[repeat(2,1fr)] gap-12 max-md:grid-cols-1">
            <div className="bg-(--color-surface) border border-(--color-border) p-10 relative transition-transform hover:border-(--color-accent) hover:transform-[translateY(-5px)] before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-(--color-accent) before:transform-[scaleY(0)] before:origin-top before:transition-[transform_0.5s] hover:before:transform-[scaleY(1)]">
              <h3 className="text-[1.8rem] font-semibold mb-6 text-(--color-accent-bright)">Initiation à la Programmation</h3>
              <ul className="list-none">
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Bases du Web (HTML, CSS, JavaScript)</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Python pour débutants</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Accompagnement dans les projets</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Bonnes pratiques dès le début</li>
              </ul>
            </div>

            <div className="bg-(--color-surface) border border-(--color-border) p-10 relative transition-transform hover:border-(--color-accent) hover:transform-[translateY(-5px)] before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-(--color-accent) before:transform-[scaleY(0)] before:origin-top before:transition-[transform_0.5s] hover:before:transform-[scaleY(1)]">
              <h3 className="text-[1.8rem] font-semibold mb-6 text-(--color-accent-bright)">Soutien Scolaire en Maths</h3>
              <ul className="list-none">
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Primaire (toutes années)</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Secondaire (1er & 2e degrés)</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Aide aux devoirs</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Préparation aux examens</li>
                <li className="py-[0.7rem] border-b border-(--color-border) text-[0.95rem] text-(--color-text-muted) transition-all hover:text-(--color-text) hover:pl-2">Renforcement des bases</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projets" className="py-32 max-md:px-4">
        <div className="max-w-300 mx-auto">
          <div className="mb-16">
            <div className="text-[0.9rem] text-(--color-accent)">03</div>
            <h2 className="text-[3rem] font-light mb-[0.1rem]">Mes Projets</h2>
            <div className="w-20 h-0.5 bg-[linear-gradient(90deg,var(--color-accent),transparent)]"></div>
          </div>

          <div className="grid gap-12">
            { /* ProjectCard here */ }
            <ProjectCard image="[image 1]" title="" tags={[]} description="" />
          </div>
        </div>
      </section>
      
      <section id="contact" className="py-32 max-md:px-4">
        <div className="max-w-300 mx-auto">
          <div className="max-w-3/4 mx-auto text-center">
            <h2 className="text-[3.5rem] font-light mb-8">Intéressé(e) par mes services ?</h2>
            <p className="text-[1.2rem] text-(--color-text-muted) mb-12 leading-[1.8]">
              { /* Description here */ }
            </p>
            <div className="flex justify-center flex-wrap gap-8">
              <Link
                href="mailto:hello@test.com"
                className="text-[1rem] text-(--color-accent) no-underline py-4 px-8 border-2 border-(--color-accent) transition-colors relative overflow-hidden hover:text-(--color-bg) before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-(--color-accent) before:transform-[scaleX(0)] before:origin-left before:transition-transform before:z-[-1] hover:before:transform-[scaleX(1)]"
                target="_self"
              >
                Email
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
