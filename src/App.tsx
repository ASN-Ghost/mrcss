function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-black/30 backdrop-blur">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          MRCSS
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Site deployment is ready.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-300">
          The React application entrypoint has been restored and can now be deployed through Netlify.
        </p>
      </section>
    </main>
  );
}

export default App;
