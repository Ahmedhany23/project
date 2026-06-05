import { useEffect } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_hociaen";
const EMAILJS_TEMPLATE_ID = "template_8ygqc6n";
const EMAILJS_PUBLIC_KEY = "4SGG5sEddRC_kLWFM";

const SESSION_KEY = "portfolio_visit_notified";
let notificationInFlight = false;

export function useVisitorNotification() {
  useEffect(() => {
    if (notificationInFlight || sessionStorage.getItem(SESSION_KEY)) return;

    const sendNotification = async () => {
      notificationInFlight = true;

      try {
        sessionStorage.setItem(SESSION_KEY, "1");

        const now = new Date();
        const visitTime = now.toLocaleString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZoneName: "short",
        });

        const referrer = document.referrer || "Direct visit / No referrer";
        const userAgent = navigator.userAgent;
        const language = navigator.language || "Unknown";
        const screenRes = `${window.screen.width}x${window.screen.height}`;
        const viewportSize = `${window.innerWidth}x${window.innerHeight}`;
        const pageUrl = window.location.href;

        let location = "Could not determine";
        try {
          const geoRes = await fetch("https://ipapi.co/json/", {
            signal: AbortSignal.timeout(3000),
          });
          if (geoRes.ok) {
            const geo = await geoRes.json();
            location = `${geo.city || "?"}, ${geo.region || "?"}, ${geo.country_name || "?"} (IP: ${geo.ip || "?"})`;
          }
        } catch {
          // Silently ignore geo failures.
        }

        const templateParams = {
          visit_time: visitTime,
          page_url: pageUrl,
          referrer,
          location,
          language,
          screen_resolution: screenRes,
          viewport: viewportSize,
          user_agent: userAgent,
        };

        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          EMAILJS_PUBLIC_KEY
        );
      } catch (err) {
        sessionStorage.removeItem(SESSION_KEY);
        console.warn("Visitor notification could not be sent:", err);
      } finally {
        notificationInFlight = false;
      }
    };

    sendNotification();
  }, []);
}
