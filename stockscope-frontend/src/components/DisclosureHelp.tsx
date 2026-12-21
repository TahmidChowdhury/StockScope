'use client'

import { useId, useRef } from 'react'

export default function DisclosureHelp() {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="min-h-11 text-xs text-sage-300 underline underline-offset-4">How to read this</button>
    <dialog ref={dialog} aria-labelledby={titleId} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-white/10 bg-[#111613] p-6 text-sm leading-6 text-slate-300 backdrop:bg-black/60">
      <h2 id={titleId} className="text-lg font-semibold text-slate-100">How to read this disclosure</h2>
      <p className="mt-3">The Senate disclosure form asks the filer to choose a dollar range for each trade. That range is all the filing tells us about the amount.</p>
      <p className="mt-3">A $16,000 sale and a $49,000 sale both fall under “Over $15k to $50k.” The filing lists this bracket as $15,001–$50,000. It measures the value of the shares sold.</p>
      <form method="dialog" className="mt-5"><button className="button-secondary">Close</button></form>
    </dialog>
  </>
}
