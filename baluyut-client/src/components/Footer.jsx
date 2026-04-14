import wflogo from '../assets/images/wireframe logo.png';

const Footer = () => {
  return (
      <footer className="bg-zinc-900 text-zinc-400">
          <div className="mx-auto max-w-6xl px-4 py-8 text-center">
                <img
                    src={wflogo}
                    alt="Wireframe Logo"
                    className="mx-auto mb-4 h-10 w-auto object-contain"
                />

                <p className="text-sm">
                    A simple wireframe-based website for showcasing layouts and content structure.
                </p>

                <p className="mt-4 text-xs">
                    © {new Date().getFullYear()} Wireframe. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;