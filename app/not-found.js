import Link from "next/link";
import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";

export const metadata = { title: "Page not found | Beyond Sky" };

export default function NotFound() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="nf">
        <div>
          <div className="nf__board" aria-hidden="true"><span>4</span><span>0</span><span>4</span></div>
          <div><span className="nf__status">Flight cancelled</span></div>
          <h1>This page has flown off.</h1>
          <p>The page you were looking for doesn&apos;t exist or has moved. Let&apos;s get you back on course.</p>
          <div className="nf__actions">
            <Link className="nf__btn nf__btn--main" href="/">Back to home</Link>
            <Link className="nf__btn nf__btn--ghost" href="/contact">Contact us</Link>
          </div>
        </div>
      </main>
    </>
  );
}
