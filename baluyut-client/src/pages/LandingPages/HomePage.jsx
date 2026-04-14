import Button from '../../components/Button';
 
const HomePage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Elevate Your Design
            </p>
            
            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Build Clean & Responsive Layouts Effortlessly
            </h1>
            
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              Quickly create modern, organized pages with a sleek layout system that adapts to your content. Focus on clarity, hierarchy, and smooth visual flow for every screen.
            </p>
            
            <div className="mt-6">
              <Button to="/about" variant="primary">
                Learn More
              </Button>
            </div>
          </div>

          <div className="flex min-h-20 items-center justify-center">
            <div className="w-full h-full rounded-[1.25rem] overflow-hidden">
              <img
                src="https://landing.moqups.com/img/_optimized/homepage/moqups-com-hero-w1920.avif"
                alt="Design workspace"
                className="w-full h-full object-cover rounded-[1.25rem]"
              />
            </div>
          </div>
          
        </div>
      </section>
 
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-10 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Instant Insights at a Glance
          </p>
          
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Quick Stats
          </h2>
          
        </div>
 
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">12</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Projects
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">08</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Sections
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">24</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Screens
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">04</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Layouts
            </p>
          </div>
          
        </div>
      </section>
 
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-10 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Key Features
          </p>
          
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Organized, Stylish, and Simple
          </h2>
          
        </div>
 
        <div className="grid gap-4 md:grid-cols-3">
          
          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            
            <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
              <img
                src="https://wireframe.cc/images/lp-img-2b.webp"
                alt="Adaptive Layouts"
                className="w-full h-full object-cover"
              />
            </div>
            
            <h3 className="mt-4 text-lg font-semibold text-zinc-900">
              Adaptive Layouts
            </h3>
            
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Layouts automatically adjust to screen size and content, keeping your pages balanced and visually pleasing.
            </p>
            
            <Button className="mt-4" variant="primary">
              View More
            </Button>
            
          </article>
 
          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            
            <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
              <img
                src="https://wireframe.cc/images/lp-img-1.webp"
                alt="Clean Components"
                className="w-full h-full object-cover"
              />
            </div>
            
            <h3 className="mt-4 text-lg font-semibold text-zinc-900">
              Clean Components
            </h3>
            
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Each section is crafted for readability and hierarchy, letting your content shine without distractions.
            </p>
            
            <Button className="mt-4" variant="primary">
              View More
            </Button>
            
          </article>
 
          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            
            <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
              <img
                src="https://wireframe.cc/images/lp-img-sections.webp"
                alt="Prototyping"
                className="w-full h-full object-cover"
              />
            </div>
            
            <h3 className="mt-4 text-lg font-semibold text-zinc-900">
              Prototyping
            </h3>
            
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Build fully structured pages quickly while keeping a sleek and professional style.
            </p>
            
            <Button className="mt-4" variant="primary">
              View More
            </Button>
            
          </article>
          
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-10 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Practical Insights
            </p>
            
            <h2 className="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl">
              Learn How to Build Clean, Structured Pages
            </h2>
            
            <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
              Step-by-step guidance to create layouts that are visually balanced and easy to navigate. Focus on hierarchy, spacing, and reusable components to speed up your workflow.
            </p>
            
            <div className="mt-6 space-y-2">
              <p className="text-sm text-zinc-700">• Plan your sections and content flow</p>
              <p className="text-sm text-zinc-700">• Use components for consistent design</p>
              <p className="text-sm text-zinc-700">• Refine spacing and alignment for clarity</p>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary">Learn More</Button>
              <Button>View Templates</Button>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <div className="w-full max-w-lg h-120 rounded-[1.25rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80"
                alt="Workspace setup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>
      
    </div>
  );
};
 
export default HomePage;