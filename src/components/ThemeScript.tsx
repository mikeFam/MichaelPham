const THEME_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    document.documentElement.setAttribute('data-theme', stored || 'dark');
    var motion = localStorage.getItem('motion');
    document.documentElement.setAttribute('data-motion', motion || 'on');
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
