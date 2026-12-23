export function smoothScrollToSection(id) {
  // The root scroll padding accounts for the fixed navigation bar.
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}
