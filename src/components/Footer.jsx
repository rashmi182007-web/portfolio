import "./Footer.css";
function Footer() {
  return (
    <footer>

      <p>
        © {new Date().getFullYear()} Rashmitha.
        Built with React + Vite.
      </p>

      <nav id="footer">

        <a
          href="https://github.com/rashmi182007-web"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/rashmitha-s-3884a4383"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

      </nav>

    </footer>
  );
}

export default Footer;