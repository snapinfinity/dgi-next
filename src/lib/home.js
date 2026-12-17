// The two pictures in the home page's Design / Build section, read on the
// server so they are in the first HTML and next/image can optimise them.
//
// Unlike the hero video these need no proxy: next/image fetches the original
// once, resizes it and serves the result from the host's CDN.

const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

// Shipped with the site, used until someone uploads a replacement.
const BUILT_IN = {
  design: "/images/hero/hero-2.webp",
  build: "/images/hero/hero-5.webp",
};

const str = (doc, field) => doc?.fields?.[field]?.stringValue || "";

// { design, build } — each an image URL. A slot the dashboard has not set
// falls back on its own, so one uploaded picture never blanks the other.
export async function getProcessImages() {
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/home_sections/process`,
      // A dashboard upload shows up within a minute without rebuilding.
      { next: { revalidate: 60 } },
    );
    // 404 just means nothing has been uploaded yet.
    if (res.ok) {
      const doc = await res.json();
      return {
        design: str(doc, "designUrl") || BUILT_IN.design,
        build: str(doc, "buildUrl") || BUILT_IN.build,
      };
    }
  } catch (e) {
    // Never block the page on this; the built-in pictures are fine.
    console.error("Process images: could not read Firestore", e);
  }
  return { ...BUILT_IN };
}
