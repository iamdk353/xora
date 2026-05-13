import { socials } from "../constants/index.jsx";

const Footer = () => {
  return (
    <footer>
      <div className="container py-10">
        <div className="flex w-full max-md:flex-col">
          <div className="small-compact flex flex-1 flex-wrap items-center justify-center gap-5">
            <p className="opacity-70">Copyright, JS Mastery</p>
          </div>
          <div className="flex items-center justify-center sm:ml-auto">
            <a
              href="/privacy"
              className="legal-after relative mr-9 text-p5 transition-all duration-500 hover:text-p1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-s1"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-p5 transition-all duration-500 hover:text-p1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-s1"
            >
              Terms of Use
            </a>
          </div>

          <ul className="flex flex-1 justify-center gap-3 max-md:mt-10 md:justify-end">
            {socials.map(({ id, url, icon, title }) => (
              <li key={id}>
                <a
                  href={url}
                  aria-label={title}
                  className="social-icon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p1/60 focus-visible:ring-offset-2 focus-visible:ring-offset-s1"
                >
                  <img
                    src={icon}
                    alt={title}
                    className="size-1/3 object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
