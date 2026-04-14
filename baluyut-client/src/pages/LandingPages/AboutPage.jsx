import Button from '../../components/Button';
 
const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
          <div className="flex min-h-72 items-center justify-center rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100">
            <img
              src="https://dam-cdn.atl.orangelogic.com/AssetLink/k71m1n07jgo4dqk526dw11nhw4ia441p/Anchor_Journey_Confluence_Brand_Tab_1.webp"
              alt="Wireframe workspace"
              className="w-full h-full rounded-[1.25rem] object-cover"
            />
          </div>
 
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Design That Works
            </p>
            
            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Turning Ideas into Clear, Structured Layouts
            </h1>
            
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              Our approach focuses on building clean and organized wireframes that guide users naturally through content. Every section is designed with balance, spacing, and clarity in mind.
            </p>
            
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">
                Back Home
              </Button>
              
              <Button to="/articles">
                Explore Articles
              </Button>
            </div>
          </div>
          
        </div>
      </section>
 
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Instant Insights at a Glance
          </p>
          
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Project Overview
          </h2>
        </div>
 
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">07</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Projects
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">14</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Sections
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">32</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Components
            </p>
          </div>
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">05</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Pages
            </p>
          </div>
          
        </div>
      </section>
 
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              How It Works
            </p>
            
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
              Simple and Structured Workflow
            </h2>
 
            <div className="mt-6 space-y-4">
              
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Plan the Layout
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Start by organizing your ideas into clear sections that define the overall structure of your page.
                </p>
              </article>
 
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Build the Structure
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Arrange components in a clean grid to maintain balance and consistency across all screen sizes.
                </p>
              </article>
 
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Refine the Details
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Enhance readability and usability by adjusting spacing, alignment, and visual hierarchy.
                </p>
              </article>
              
            </div>
          </div>
 
          <div className="flex min-h-72 items-center justify-center rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100">
            <img
              src="https://dam-cdn.atl.orangelogic.com/AssetLink/sfr1x0ctcr3k8w56256gb5787tta8s8t/Anchor_Journey_Confluence_Brand_Carousel_2.webp"
              alt="Wireframe grid"
              className="w-full h-full rounded-[1.25rem] object-cover"
            />
          </div>
          
        </div>
      </section>
      
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Our Purpose
            </p>
            
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
              Designing with Clarity in Mind
            </h2>
            
            <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
              We focus on creating layouts that are simple, structured, and easy to understand. Every design decision is guided by clarity, usability, and consistency.
            </p>

            <p className="mt-4 text-sm leading-7 text-zinc-600">
              By combining clean components with thoughtful spacing, we help transform complex ideas into intuitive user experiences.
            </p>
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
 
export default AboutPage;