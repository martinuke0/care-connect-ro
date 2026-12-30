"use client";

import { useState } from "react";
import { caregivers } from "@/lib/data";
import { Caregiver } from "@/lib/types";

export default function Home() {
  const [city, setCity] = useState("");
  const [filtered, setFiltered] = useState<Caregiver[]>(caregivers);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const results = caregivers.filter(
      (c) =>
        !city ||
        c.city.toLowerCase().includes(city.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          CareConnect RO
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Găsește îngrijitori verificați pentru seniori — cumpărături, companie, medicamente, însoțire la medic.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Cererea este mult mai mare decât oferta de îngrijitori de încredere în România.
        </p>
      </header>

      <form onSubmit={handleSearch} className="flex gap-3 max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Oraș (ex: București, Cluj...)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700"
        >
          Caută
        </button>
      </form>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold">{c.name}</h2>
                <p className="text-slate-500">{c.city}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{c.rating} ★ ({c.reviews})</p>
                <p className="text-lg font-semibold text-blue-600">{c.hourlyRate} RON/h</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{c.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.skills.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span
                className={`text-sm font-medium ${
                  c.available ? "text-green-600" : "text-slate-400"
                }`}
              >
                {c.available ? "Disponibil" : "Ocupat momentan"}
              </span>
              <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800">
                Rezervă
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-slate-500 mt-10">
          Nu am găsit îngrijitori în acest oraș. Încearcă altul sau contactează-ne.
        </p>
      )}

      <footer className="mt-16 text-center text-sm text-slate-500">
        MVP practic — înlocuiește datele mock cu Supabase când ești gata.
      </footer>
    </div>
  );
}
