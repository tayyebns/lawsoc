"use client";
import { useState } from "react";
import type { Resource } from "@/data/hub";
import { EmptyState } from "@/components/shared/EmptyState";
export function ResourceLibrary({ resources }: { resources: Resource[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(resources.map((r) => r.category))];
  const visible = resources.filter(
    (r) => category === "All" || r.category === category,
  );
  return (
    <div>
      {resources.length > 0 && (
        <div className="mb-6">
          <label className="text-ink-700 mr-4" htmlFor="resource-category">
            Filter by category
          </label>
          <select
            id="resource-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-ink-200 bg-cream-50 text-ink-700 px-4 py-3 max-w-full"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <p className="text-ink-500 text-sm mt-3" role="status">
            {visible.length} {visible.length === 1 ? "resource" : "resources"}
          </p>
        </div>
      )}
      {visible.length === 0 ? (
        <EmptyState
          title="A library in the making"
          description="Workshop presentations, academic materials, career development resources and legal research guidance will appear here once supplied."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((resource) => (
            <article
              id={`resource-${resource.id}`}
              key={resource.id}
              className="hub-card scroll-mt-24"
            >
              <p className="section-label mb-4">{resource.category}</p>
              <h3 className="text-2xl text-navy-900 mb-3">{resource.title}</h3>
              <p className="text-ink-500">{resource.description}</p>
              {resource.href ? (
                <a
                  className="hub-link"
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open {resource.title}
                  {resource.format ? ` (${resource.format})` : ""} ↗
                </a>
              ) : (
                <p className="text-ink-500 text-sm mt-5">
                  File or link awaiting publication.
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
