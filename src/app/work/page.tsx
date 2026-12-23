import type { Metadata } from "next";
import s from "@/components/home/home.module.css";
import { TopBar } from "@/components/home/top-bar";
import { PanelShell } from "@/components/panel-shell";
import { PlainShell } from "@/components/plain-shell";
import { WorkHistory } from "@/components/work-history";
import w from "@/components/work/work.module.css";

const title = "Work history - Alex Fracazo";
const description =
  "Every role, newest first, with the case studies from each. Product designer who takes new ideas from zero to one.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["/images/opengraph.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/opengraph.jpg"],
  },
};

export default function Work() {
  return (
    <PanelShell>
      <PlainShell wide className={s.shell}>
        <div className={`${s.home} ${w.work}`}>
          <TopBar onWork />
          <WorkHistory />
          <footer className={s.contact}>
            <h2>Get in touch</h2>
            <p>Hybrid or remote, on Australian east coast time.</p>
            <div className={s.links}>
              <a href="mailto:fracazo@duck.com">Email</a>
              <a href="https://www.linkedin.com/in/fracazo">LinkedIn</a>
              <a href="https://github.com/fracazo">GitHub</a>
            </div>
          </footer>
        </div>
      </PlainShell>
    </PanelShell>
  );
}
