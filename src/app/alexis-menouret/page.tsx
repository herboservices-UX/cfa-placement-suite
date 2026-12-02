import { notFound, redirect } from "next/navigation";

export default function AlexisMenouretRedirectPage() {
  const siteProfile = process.env.SITE_PROFILE;

  if (siteProfile === "alexandre") {
    notFound();
  }

  if (siteProfile === "alexis") {
    redirect("/");
  }

  redirect("/alexis");
}
