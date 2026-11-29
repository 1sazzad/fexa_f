import { Phone, Zap } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

function PlatformIcon({ type, size = 17 }) {
  if (type === "facebook") {
    return <FaFacebookF size={size} />;
  }

  if (type === "instagram") {
    return <FaInstagram size={size} />;
  }

  if (type === "whatsapp") {
    return <FaWhatsapp size={size} />;
  }

  if (type === "phone") {
    return <Phone size={size} />;
  }

  return <Zap size={size} />;
}

export function FloatingParticles({ color }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(16)].map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full"
          style={{
            background: color,
            left: `${4 + ((i * 19) % 92)}%`,
            top: `${7 + ((i * 31) % 86)}%`,
            opacity: 0.25,
            boxShadow: `0 0 12px ${color}`,
            animation: `productParticle ${
              3 + (i % 4)
            }s ease-in-out infinite`,
            animationDelay: `${i * 0.28}s`,
          }}
        />
      ))}
    </div>
  );
}

export function SocialConnection({ color }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
      <div
        className="absolute left-[5%] right-[5%] top-1/2 h-px opacity-20"
        style={{
          background: `linear-gradient(
            90deg,
            transparent,
            ${color},
            transparent
          )`,
        }}
      />

      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute top-1/2 h-1.5 w-1.5 rounded-full"
          style={{
            background: color,
            boxShadow: `0 0 14px ${color}`,
            animation: "dataFlow 4s linear infinite",
            animationDelay: `${i * 1.3}s`,
          }}
        />
      ))}
    </div>
  );
}

export function SocialIcons({ platforms, color }) {
  return (
    <div className="absolute -top-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
      {platforms.map((platform, index) => (
        <div
          key={platform.label}
          title={platform.label}
          className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/95 shadow-xl backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-slate-900/15"
          style={{
            animation: `socialFloat ${
              3 + index * 0.5
            }s ease-in-out infinite`,
            animationDelay: `${index * 0.35}s`,
            boxShadow: `0 8px 30px ${color}18`,
          }}
        >
          <span
            className="transition-transform duration-300 group-hover:scale-110"
            style={{
              color:
                platform.type === "facebook"
                  ? "#1877F2"
                  : platform.type === "instagram"
                    ? "#E4405F"
                    : platform.type === "whatsapp"
                      ? "#25D366"
                      : color,
            }}
          >
            <PlatformIcon type={platform.type} size={17} />
          </span>
        </div>
      ))}
    </div>
  );
}
