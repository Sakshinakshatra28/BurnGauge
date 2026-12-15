import { APP_NAME } from '@optimizer/shared';

export default function App() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex items-center justify-center p-6">
      <div className="max-w-xl text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
          By Meterline
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{APP_NAME}</h1>
        <p className="text-slate-600">
          Workspace initialized. Ready to build the pricing catalog and deterministic cost engine.
        </p>
      </div>
    </main>
  );
}
