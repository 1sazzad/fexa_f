import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCT_ROUTES } from "../../config/routes";
import { FloatingParticles, SocialConnection, SocialIcons } from "./ProductDecorations";
import ChatMock from "./ChatMock";
import RecruiterMock from "./RecruiterMock";
import VoiceMock from "./VoiceMock";

const MOCKS = { Chat: ChatMock, Recruit: RecruiterMock, Voice: VoiceMock };

export default function ProductCard({ product, index }) {
  const Mock = MOCKS[product.tag];
  return (
              <div
                className="product-card group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 p-[1px]"
                style={{
                  "--product-color": product.color,
                }}
              >
                {/* Animated border */}
                <div
                  className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(
                      110deg,
                      transparent 20%,
                      ${product.color}60,
                      transparent 55%
                    )`,
                    backgroundSize: "200% 100%",
                    animation:
                      "borderSweep 3s linear infinite",
                  }}
                />

                <div
                  className="relative grid grid-cols-1 items-center gap-12 overflow-hidden rounded-[23px] bg-white/95 p-6 lg:grid-cols-2 sm:p-9"
                >
                  <FloatingParticles
                    color={product.color}
                  />

                  <SocialConnection
                    color={product.color}
                  />

                  {/* ======================================================
                      CONTENT
                      ====================================================== */}

                  <div
                    className={`relative z-10 min-w-0 ${
                      index % 2 === 1
                        ? "lg:order-2"
                        : ""
                    }`}
                  >
                    {/* Tag */}
                    <div className="mb-4 flex items-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
                        style={{
                          color: product.ink,
                          background: `${product.color}15`,
                          border: `1px solid ${product.color}30`,
                        }}
                      >
                        {product.tag}
                      </span>

                      <span className="text-[10px] uppercase tracking-widest text-slate-600">
                        AI Powered
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {product.title}
                    </h3>

                    {/* Tagline */}
                    <p
                      className="mt-2 text-sm font-semibold"
                      style={{
                        color: product.ink,
                      }}
                    >
                      {product.tagline}
                    </p>

                    {/* Description */}
                    <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                      {product.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-5 flex flex-col gap-3">
                      {product.items.map((item) => (
                        <li
                          key={item}
                          className="group/item flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <span
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{
                              background: `${product.color}12`,
                              border: `1px solid ${product.color}25`,
                            }}
                          >
                            <Check
                              size={11}
                              style={{
                                color: product.color,
                              }}
                              className="transition-transform duration-300 group-hover/item:scale-125"
                            />
                          </span>

                          <span className="transition-colors duration-300 group-hover/item:text-slate-900">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Explore button */}
                    {PRODUCT_ROUTES[product.tag] ? (
                      <Link
                      to={PRODUCT_ROUTES[product.tag]}
                      className="product-explore mt-7 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        borderColor: `${product.color}45`,
                        color: product.ink,
                        background: `${product.color}08`,
                      }}
                    >
                      Explore {product.tag}

                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                    ) : (
                      <button type="button" disabled className="product-explore mt-7 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ color: product.ink, borderColor: product.color + "45" }} title="Recruiter details coming soon">Explore {product.tag}<ArrowRight size={13} aria-hidden="true" /></button>
                    )}
                  </div>

                  {/* ======================================================
                      MOCKUP
                      ====================================================== */}

                  <div
                    className={`relative z-10 flex min-w-0 min-h-[290px] items-center justify-center ${
                      index % 2 === 1
                        ? "lg:order-1"
                        : ""
                    }`}
                  >
                    <SocialIcons
                      platforms={product.platforms}
                      color={product.color}
                    />

                    {/* Glow */}
                    <div
                      className="pointer-events-none absolute h-56 w-56 rounded-full blur-[80px]"
                      style={{
                        background: `${product.color}18`,
                        animation:
                          "mockGlow 4s ease-in-out infinite",
                      }}
                    />

                    {/* Mock */}
                    <div
                      className="product-mock relative z-10 w-full max-w-[390px] transition-transform duration-700 group-hover:-translate-y-2"
                      style={{
                        filter: `drop-shadow(0 25px 55px ${product.color}12)`,
                      }}
                    >
                      <Mock />
                    </div>

                    {/* AI processing badge */}
                    <div
                      className="absolute -bottom-7 right-0 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-white/95 px-3 py-1.5 shadow-2xl backdrop-blur-md"
                      style={{
                        animation:
                          "badgeFloat 3s ease-in-out infinite",
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          background:
                            product.color,
                          boxShadow: `0 0 10px ${product.color}`,
                        }}
                      />

                      <span className="text-[11px] font-medium text-slate-600">
                        AI processing
                      </span>
                    </div>
                  </div>

                  {/* Corner glow */}
                  <div
                    className="pointer-events-none absolute -bottom-20 -right-20 h-52 w-52 rounded-full blur-[90px] opacity-20"
                    style={{
                      background: product.color,
                    }}
                  />
                </div>
              </div>
  );
}
