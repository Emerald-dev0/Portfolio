import type { ReactNode } from "react";
import Footer from "../../components/sections/Footer";
import Nav from "../../components/sections/Nav";

/**
 * Blog layout, the same nav and footer as the home page, so the blog feels
 * like part of the site, not a separate island. Both components are default
 * exports; they are named here so the JSX below reads the same as it did when
 * they were named exports.
 */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
