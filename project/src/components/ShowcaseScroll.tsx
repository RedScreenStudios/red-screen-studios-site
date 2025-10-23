import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function ShowcaseScroll() {
  return (
    <div id="showcase-section" className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Experience <span className="text-gradient">Cinematic Excellence</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Next-gen AI advertising that turns every product into a visual masterpiece
            </p>
          </>
        }
      >
        <img
          src="/ipad.png"
          alt="Red Screen Studios showcase"
          className="mx-auto rounded-2xl object-cover h-full w-full object-center"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
