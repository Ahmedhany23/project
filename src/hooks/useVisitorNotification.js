import { useEffect } from "react";

const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1513321873981702165/HWOQnVWWl8GI0f65eZfPxP1FiRJticVKcRTwRhwTucIf5FrXCJ45qRefBN-Cl49xpq1i";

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
          const geoRes = await fetch("https://ipapi.co/json/");
          if (geoRes.ok) {
            const geo = await geoRes.json();

            location = `${geo.city || "?"}, ${
              geo.region || "?"
            }, ${geo.country_name || "?"} (IP: ${geo.ip || "?"})`;
          }
        } catch (err) {
          // Best-effort visitor context only.
        }

        await fetch(DISCORD_WEBHOOK_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            embeds: [
              {
                title: "New Portfolio Visitor",
                color: 3447003,
                fields: [
                  {
                    name: "Visit Time",
                    value: visitTime,
                  },
                  {
                    name: "Page URL",
                    value: pageUrl,
                  },
                  {
                    name: "Referrer",
                    value: referrer,
                  },
                  {
                    name: "Location",
                    value: location,
                  },
                  {
                    name: "Language",
                    value: language,
                    inline: true,
                  },
                  {
                    name: "Screen",
                    value: screenRes,
                    inline: true,
                  },
                  {
                    name: "Viewport",
                    value: viewportSize,
                    inline: true,
                  },
                  {
                    name: "User Agent",
                    value: userAgent.slice(0, 1024),
                  },
                ],
                timestamp: new Date().toISOString(),
              },
            ],
          }),
        });
      } catch (err) {
        sessionStorage.removeItem(SESSION_KEY);
        console.warn("Visitor notification could not be sent:", err);
      } finally {
        notificationInFlight = false;
      }
    };

    const scheduleIdleTask =
      window.requestIdleCallback ||
      ((callback) => window.setTimeout(callback, 4000));
    const cancelIdleTask = window.cancelIdleCallback || window.clearTimeout;

    const taskId = scheduleIdleTask(sendNotification, { timeout: 6000 });

    return () => cancelIdleTask(taskId);
  }, []);
}