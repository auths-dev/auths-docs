"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { searchPages } from "../lib/page-graph";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
    else trigger.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <button ref={trigger} className="search-button" onClick={() => setOpen(true)} type="button" aria-label="Search documentation">
        <MagnifyingGlassIcon aria-hidden="true" size={16} />
        <span>Search docs</span>
        <kbd>⌘ K</kbd>
      </button>
      {open && (
        <div className="search-backdrop">
          <button className="search-dismiss" onClick={() => setOpen(false)} type="button" aria-label="Close search" />
          <section className="search-dialog" aria-label="Search documentation" role="dialog" aria-modal="true">
            <div className="search-input-row">
              <MagnifyingGlassIcon aria-hidden="true" size={18} />
              <input ref={input} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Auths documentation" aria-label="Search query" />
              <button onClick={() => setOpen(false)} type="button" aria-label="Close search"><XIcon aria-hidden="true" size={18} /></button>
            </div>
            <div className="search-results">
              {searchPages(query).map((page) => (
                <Link href={page.path} key={page.id} onClick={() => setOpen(false)}>
                  <strong>{page.title}</strong><span>{page.description}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
