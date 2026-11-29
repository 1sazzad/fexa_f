import Reveal from "../common/Reveal";
import Eyebrow from "../common/Eyebrow";
import { PRODUCT_BLOCKS } from "../../data/products";
import ProductCard from "../products/ProductCard";
import AutomationFlow from "../products/AutomationFlow";
import "./ProductsSection.css";

function ProductsSection() {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-slate-950 fx-section"
    >
      {/* ==================================================================
          AMBIENT BACKGROUND
          ================================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-20 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/[0.035] blur-[140px]" />

        <div className="absolute left-0 top-[35%] h-[400px] w-[300px] rounded-full bg-cyan-500/[0.025] blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[450px] w-[350px] rounded-full bg-violet-500/[0.025] blur-[130px]" />
      </div>

      {/* ==================================================================
          HEADER
          ================================================================== */}

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <Eyebrow>Our Products</Eyebrow>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="fexa-title fexa-title-center">
<span>AI agents that work</span>
<strong>for you.</strong>
</h2>
        </Reveal>

        <Reveal delay={150}>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Connect your business channels and let AI
            handle customer conversations, recruitment
            and calls automatically — even while you&apos;re
            away.
          </p>
        </Reveal>

        {/* Live automation status */}
        <Reveal delay={220}>
          <div className="mx-auto mt-7 flex w-fit items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.045] px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[11px] font-medium text-emerald-700">
              AI automation is always running
            </span>
          </div>
        </Reveal>
      </div>

      {/* ==================================================================
          PRODUCT CARDS
          ================================================================== */}

      <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-col gap-8 px-4 sm:px-6">
        {PRODUCT_BLOCKS.map((product, index) => (
          <Reveal delay={index * 120} key={product.title}>
            <ProductCard product={product} index={index} />
          </Reveal>
        ))}
      </div>

      {/* ==================================================================
          AUTOMATION FLOW
          ================================================================== */}

      <AutomationFlow />

      {/* ==================================================================
          ANIMATIONS
          ================================================================== */}

      
    </section>
  );
}

export default ProductsSection;