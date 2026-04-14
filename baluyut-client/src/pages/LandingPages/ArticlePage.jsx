// import Button from '../components/Button';
 
// const ArticlePage = () => {
//   return (
//     <div className="flex w-full flex-col gap-6">
      
//       <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
//         <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
//           {/* LEFT SIDE (TEXT) */}
//           <div>
//             <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
//               Explore Ideas
//             </div>
            
//             <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
//               Insights to Help You Build Better Layouts
//             </h1>
            
//             <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
//               Discover simple and practical guides that help you create clean, structured, and visually balanced pages with ease.
//             </p>

//             <div className="mt-6">
//               <Button to="/">Back Home</Button>
//             </div>
//           </div>

//           <div className="flex min-h-20 items-center justify-center">
//             <div className="w-full h-full rounded-[1.25rem] overflow-hidden">
//               <img
//                 src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80"
//                 alt="Design workspace"
//                 className="w-full h-full object-cover rounded-[1.25rem]"
//               />
//             </div>
//           </div>

//         </div>
        
//       </section>

//       <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"> 
//         <div className="mb-6">
//           <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
//             Browse Topics
//           </p>
          
//           <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
//             Explore by Category
//           </h2>
//         </div>

//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          
//           <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
//             <h3 className="text-lg font-semibold text-zinc-900">
//               Layout Design
//             </h3>
//             <p className="mt-3 text-sm text-zinc-600">
//               Learn how to structure pages with balance, spacing, and alignment.
//             </p>
//           </div>

//           <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
//             <h3 className="text-lg font-semibold text-zinc-900">
//               UI Components
//             </h3>
//             <p className="mt-3 text-sm text-zinc-600">
//               Discover reusable components that improve consistency and design flow.
//             </p>
//           </div>

//           <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
//             <h3 className="text-lg font-semibold text-zinc-900">
//               Prototyping
//             </h3>
//             <p className="mt-3 text-sm text-zinc-600">
//               Turn wireframes into functional layouts with a clean visual structure.
//             </p>
//           </div>

//         </div>
        
//       </section>
      
//       <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        
//         <div className="mb-6">
          
//           <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
//             Featured Articles
//           </p>
          
//           <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
//             Learn Through Simple Guides
//           </h2>
          
//         </div>
 
//         <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          
//           <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
//             <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
//               <img
//                 src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
//                 alt="Layout design"
//                 className="w-full h-full object-cover"
//               />
//             </div>
            
//             <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
//               Design Basics
//             </p>
            
//             <h3 className="mt-2 text-lg font-semibold text-zinc-900">
//               Understanding Layout Foundations
//             </h3>
            
//             <p className="mt-3 text-sm leading-6 text-zinc-600">
//               Learn how to structure your pages with proper spacing, alignment, and hierarchy for better readability.
//             </p>
            
//             <Button className="mt-4">Read More</Button>
            
//           </article>
 
//           <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
//             <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
//               <img
//                 src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
//                 alt="Layout design"
//                 className="w-full h-full object-cover"
//               />
//             </div>
            
//             <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
//               Layout Tips
//             </p>
            
//             <h3 className="mt-2 text-lg font-semibold text-zinc-900">
//               Creating Clean and Balanced Sections
//             </h3>
            
//             <p className="mt-3 text-sm leading-6 text-zinc-600">
//               Discover techniques to organize content into clear sections that feel natural and easy to follow.
//             </p>
            
//             <Button className="mt-4">Read More</Button>
            
//           </article>
 
//           <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
//             <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
//               <img
//                 src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
//                 alt="Layout design"
//                 className="w-full h-full object-cover"
//               />
//             </div>
            
//             <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
//               Components
//             </p>
            
//             <h3 className="mt-2 text-lg font-semibold text-zinc-900">
//               Using Cards for Better Content Flow
//             </h3>
            
//             <p className="mt-3 text-sm leading-6 text-zinc-600">
//               Explore how card-based layouts improve readability and make your content easier to scan.
//             </p>
            
//             <Button className="mt-4">Read More</Button>
            
//           </article>
 
//           <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
//             <div className="aspect-4/3 rounded-[1.25rem] overflow-hidden">
//               <img
//                 src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
//                 alt="Layout design"
//                 className="w-full h-full object-cover"
//               />
//             </div>
            
//             <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
//               Workflow
//             </p>
            
//             <h3 className="mt-2 text-lg font-semibold text-zinc-900">
//               From Wireframe to Final Design
//             </h3>
            
//             <p className="mt-3 text-sm leading-6 text-zinc-600">
//               See how simple wireframes evolve into polished layouts while keeping structure and clarity intact.
//             </p>
            
//             <Button className="mt-4">Read More</Button>
            
//           </article>
          
//         </div>
        
//       </section>

//     </div>
//   );
// };
 
// export default ArticlePage;

import { useParams } from 'react-router-dom';
import Button from '../../components/Button';
import articles from '../../assets/article-content.js'
 
function ArticlePage() {
  const { name } = useParams();
  const article = articles.find(article => article.name === name);
 
  if (!article) {
    return (
      <div className="flex w-full flex-col gap-6 min-h-screen">
        <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 flex items-center justify-center">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold text-zinc-900">Article not found</h1>
            <Button to="/articles" className="mt-6">
              Back to Articles
            </Button>
          </div>
        </section>
      </div>
    );
  }
 
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4">
            <Button to="/articles">← Back to Articles</Button>
          </div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Article
          </p>
          <h1 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            {article.name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </p>
        </div>
      </section>
 
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {article.image && (
            <div className="mb-8 rounded-[1.25rem] overflow-hidden border-2 border-zinc-900">
              <img src={article.image} alt={article.title} className="w-full h-auto object-cover" />
            </div>
          )}
 
          <div className="prose prose-sm max-w-none space-y-4 text-zinc-700">
            {article.content.map((paragraph, index) => (
              <p key={index} className="text-base leading-7 text-zinc-700 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>
 
          <div className="mt-8 border-t-2 border-zinc-900 pt-6">
            <Button to="/articles">Back to Articles</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
 
export default ArticlePage;