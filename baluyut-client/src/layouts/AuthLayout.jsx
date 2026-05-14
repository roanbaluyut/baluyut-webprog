import { Outlet } from 'react-router-dom';
import wfbanner from '../assets/images/wireframe auth.png';

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-black text-zinc-900">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_0.95fr]">
        <div className="relative overflow-hidden border-zinc-900 lg:border-r lg:sticky lg:top-0 lg:h-screen">
          <img
            src={wfbanner}
            alt="Auth visual"
            className="h-full w-full object-cover"
          />
        </div>

        <main className="flex items-start bg-white px-6 py-10 sm:px-10 lg:px-16 lg:overflow-y-auto">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>

      </div>
    </section>
  );
};

export default AuthLayout;
