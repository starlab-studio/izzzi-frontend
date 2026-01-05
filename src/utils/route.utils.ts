export function isPublicPage(pathname?: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const currentPath = pathname || window.location.pathname;

  if (
    currentPath.startsWith("/auth") ||
    currentPath.startsWith("/unauthorized")
  ) {
    return true;
  }

  const publicRoutes = [
    "/",
    "/about",
    "/contact",
    "/faq",
    "/legal-notice",
    "/subscription",
    "/design-guide",
  ];

  if (
    publicRoutes.includes(currentPath) ||
    currentPath.startsWith("/contact/")
  ) {
    return true;
  }

  if (currentPath.startsWith("/quiz/")) {
    return true;
  }

  return false;
}

export function isAuthPage(pathname?: string): boolean {
  return isPublicPage(pathname);
}
