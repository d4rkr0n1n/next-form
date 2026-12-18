"use client";

import { useActionState, useState } from "react";
import { submitVibe, type FormState } from "./actions";

const initialState: FormState = { ok: false, message: "", errors: {} };

const VIBES = [
  { value: "chill", label: "chill", emoji: "🧊" },
  { value: "chaotic", label: "chaotic", emoji: "🌀" },
  { value: "main character", label: "main character", emoji: "💅" },
  { value: "npc", label: "npc", emoji: "🤖" },
];

const inputClass =
  "w-full rounded-2xl border-[3px] border-black bg-white px-4 py-3 text-lg font-medium text-black placeholder:text-black/40 shadow-[4px_4px_0_0_#000] outline-none transition focus:-translate-x-0.5 focus:-translate-y-0.5 focus:bg-[#fff9c4] focus:shadow-[6px_6px_0_0_#000]";

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="mt-2 inline-block -rotate-1 rounded-lg bg-[#ff5c8a] px-2 py-0.5 text-sm font-bold text-black">
      {msg}
    </p>
  );
}

export default function VibeForm() {
  const [state, formAction, pending] = useActionState(submitVibe, initialState);
  const [msgLen, setMsgLen] = useState(0);
  // Remember which success we dismissed so "run it back" shows a fresh form.
  const [dismissed, setDismissed] = useState<FormState | null>(null);
  const showSuccess = state.ok && state !== dismissed;

  if (showSuccess) {
    return (
      <div className="animate-pop rounded-[2rem] border-[3px] border-black bg-[#b8ff5c] p-8 text-center shadow-[8px_8px_0_0_#000]">
        <div className="text-6xl">🎉</div>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-black">
          {state.message}
        </h2>
        <p className="mt-2 text-lg font-medium text-black/70">
          we got ur submission. we&apos;ll hmu soon fr.
        </p>
        <button
          type="button"
          onClick={() => {
            setDismissed(state);
            setMsgLen(0);
          }}
          className="mt-6 rounded-full border-[3px] border-black bg-white px-6 py-3 font-bold text-black shadow-[4px_4px_0_0_#000] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          run it back ↺
        </button>
      </div>
    );
  }

  const fresh = state.ok; // dismissed success → blank form
  const v = fresh ? undefined : state.values;
  const errors = fresh ? {} : state.errors;

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-6 rounded-[2rem] border-[3px] border-black bg-[#c9b8ff] p-6 shadow-[8px_8px_0_0_#000] sm:p-8"
    >
      {state.message && !fresh && (
        <div className="rounded-2xl border-[3px] border-black bg-[#ff5c8a] px-4 py-3 font-bold text-black">
          😬 {state.message}
        </div>
      )}

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-black uppercase tracking-widest text-black">
          ur name
        </label>
        <input
          id="name"
          name="name"
          placeholder="e.g. alex ✌️"
          defaultValue={v?.name}
          className={inputClass}
          aria-invalid={!!errors.name}
        />
        <FieldError msg={errors.name} />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-black uppercase tracking-widest text-black">
          email (we won&apos;t spam, pinky promise)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@slay.com"
          defaultValue={v?.email}
          className={inputClass}
          aria-invalid={!!errors.email}
        />
        <FieldError msg={errors.email} />
      </div>

      <fieldset>
        <legend className="mb-3 block text-sm font-black uppercase tracking-widest text-black">
          current vibe
        </legend>
        <div className="flex flex-wrap gap-3">
          {VIBES.map((vibe) => (
            <label key={vibe.value} className="cursor-pointer">
              <input
                type="radio"
                name="vibe"
                value={vibe.value}
                defaultChecked={v?.vibe === vibe.value}
                className="peer sr-only"
              />
              <span className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-white px-4 py-2 font-bold text-black shadow-[3px_3px_0_0_#000] transition peer-checked:-rotate-2 peer-checked:bg-[#ffe14d] peer-checked:shadow-[5px_5px_0_0_#000] peer-focus-visible:ring-4 peer-focus-visible:ring-black/30 hover:-translate-y-0.5">
                <span>{vibe.emoji}</span>
                {vibe.label}
              </span>
            </label>
          ))}
        </div>
        <FieldError msg={errors.vibe} />
      </fieldset>

      <div>
        <div className="mb-2 flex items-end justify-between">
          <label htmlFor="message" className="block text-sm font-black uppercase tracking-widest text-black">
            spill the tea ☕
          </label>
          <span className="text-xs font-bold text-black/60">{msgLen}/280</span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={280}
          placeholder="what's on ur mind..."
          defaultValue={v?.message}
          onChange={(e) => setMsgLen(e.target.value.length)}
          className={`${inputClass} resize-none`}
          aria-invalid={!!errors.message}
        />
        <FieldError msg={errors.message} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-black bg-black px-6 py-4 text-xl font-black text-[#b8ff5c] shadow-[6px_6px_0_0_#ff5c8a] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#ff5c8a] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <>
            <span className="animate-spin">🌀</span> sending...
          </>
        ) : (
          <>
            send it <span className="transition group-hover:translate-x-1 group-hover:-rotate-12">🚀</span>
          </>
        )}
      </button>
    </form>
  );
}
