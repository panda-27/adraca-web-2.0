import { redirect } from "next/navigation";

/**
 * Root Page - Redirects to default locale (en)
 * The middleware will handle locale detection, but this ensures
 * the redirect happens server-side for better UX and SEO.
 */
export default function RootPage() {
    redirect("/en");
}
