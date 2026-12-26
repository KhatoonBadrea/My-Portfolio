import portrait from "../../../assets/images/khatoon-portrait.webp";
import HeroCircuit from "./HeroCircuit";
import HeroBeam from "./HeroBeam";

// The beam overlay is masked by the portrait's own alpha so the diagonal and the
// frosted fill only cover the jacket, never the empty area around the portrait.
const portraitMask = {
  maskImage: `url(${portrait})`,
  WebkitMaskImage: `url(${portrait})`,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
};

// Soft feather on the bottom and right edges so the portrait and the frosted
// overlay melt into the background instead of ending in a hard crop.
const bottomFade = {
  maskImage: "linear-gradient(to bottom, #000 93%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(to bottom, #000 93%, transparent 100%)",
};

const rightFade = {
  maskImage: "linear-gradient(to right, #000 93%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(to right, #000 93%, transparent 100%)",
};

export default function HeroVisual() {
  return (
    <div className="relative ml-auto aspect-square w-full max-w-160">
      <HeroCircuit />
      <div
        data-no-trail
        className="absolute right-[10%] bottom-0 w-[61%]"
        style={rightFade}
      >
        <div className="relative" style={bottomFade}>
          <img
            data-no-trail
            src={portrait}
            alt="Khatoon Badrea"
            decoding="async"
            fetchPriority="high"
            className="block h-auto w-full select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={portraitMask}
          >
            <HeroBeam />
          </div>
        </div>
      </div>
    </div>
  );
}
