import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteText } from "../data/siteText";
import { useLanguage } from "../i18n";

/**
 * Bar fixed at the bottom of phones: price on one side, booking button on the other.
 * With a booking box on the page (#book) it scrolls there; otherwise it opens WhatsApp.
 */
export default function MobileBookBar({ price, href, label }: { price?: string; href: string; label?: string }) {
  const { language } = useLanguage();
  const ui = siteText[language].booking;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const box = document.getElementById("book")?.getBoundingClientRect();
      const boxVisible = box ? box.top < window.innerHeight - 160 && box.bottom > 120 : false;
      const visible = (window.scrollY > 300 || Boolean(price)) && !boxVisible;
      setShow(visible);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [price]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-white/95 px-4 pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
      {...(show ? {} : { inert: "" })} // hidden bar: not reachable with the keyboard
    >
      <div className="flex items-center justify-between gap-4">
        {price && (
          <p className="min-w-0 leading-tight">
            <span className="block text-xs text-sand-600">{ui.from}</span>
            <span className="text-xl font-bold text-sand-900" dir="ltr">{price}</span>{" "}
            {!label && <span className="text-xs text-sand-600">{ui.perPerson}</span>}
          </p>
        )}
        <a
          href={href}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-3 text-base font-semibold text-white ${price ? "flex-shrink-0" : "w-full"}`}
        >
          <MessageCircle className="h-5 w-5" />
          {price ? ui.stickyButton : ui.button}
        </a>
      </div>
    </div>
  );
}
