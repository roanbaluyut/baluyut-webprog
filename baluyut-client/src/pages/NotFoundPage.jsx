import Button from '../components/Button';

function NotFoundPage() {
    return (
        <div className="flex w-full flex-col gap-6">

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        Error 404
                    </p>

                    <h1 className="mt-3 text-4xl font-bold text-zinc-900 sm:text-5xl">
                        Page Not Found
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
                        The page you’re looking for doesn’t exist or may have been moved. 
                        Please check the URL or return to the homepage.
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button to="/" variant="primary">
                            Go Home
                        </Button>
                    </div>

                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-6 text-center">
                    
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                        Tip
                    </p>

                    <p className="mt-3 text-sm text-zinc-700">
                        If you typed the URL manually, double-check the spelling. 
                        Broken links can happen, but we’ll help you get back on track.
                    </p>

                </div>
            </section>

        </div>
    );
}

export default NotFoundPage;