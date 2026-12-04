const fallbackTitle = "Hola mundo";

export function dashboardTitle() {
  const configured = import.meta.env.VITE_DASHBOARD_TITLE;
  if (typeof configured !== "string") {
    return fallbackTitle;
  }

  const title = configured.trim();
  return title === "" ? fallbackTitle : title;
}
