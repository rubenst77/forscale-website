/** Cover images for blog cards (Unsplash, editorial use). */
const CLUSTER_IMAGES: Record<string, string> = {
  "apollo-competitive":
    "https://images.unsplash.com/photo-1556761175-5973dcff32e7?auto=format&fit=crop&w=900&q=80",
  "data-transparency":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  "vs-competitor":
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
  "alternatives-by-vendor":
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
  "category-tools":
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
  "outbound-playbooks":
    "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=900&q=80",
  "product-updates":
    "https://images.unsplash.com/photo-1521737710482-d829981f4461?auto=format&fit=crop&w=900&q=80",
};

const SLUG_IMAGES: Record<string, string> = {
  "xlead-vs-apollo":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  "best-apollo-alternatives-2026":
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  "where-do-b2b-databases-get-their-data":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  "xlead-vs-lusha":
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  "xlead-vs-zoominfo":
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80";

export function getBlogCardImage(slug: string, cluster: string): string {
  return SLUG_IMAGES[slug] ?? CLUSTER_IMAGES[cluster] ?? DEFAULT_IMAGE;
}
