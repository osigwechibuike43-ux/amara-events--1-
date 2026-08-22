import { Plus, Trash2, Pencil, ImageOff } from "lucide-react";
import { useState } from "react";
import { useAdminResource } from "../hooks/useAdminResource";
import { ResourceConfig } from "./resourceConfigs";
import { ResourceForm } from "./ResourceForm";

interface ResourceManagerProps {
  config: ResourceConfig;
}

type Row = Record<string, unknown> & { id: string };

export function ResourceManager({ config }: ResourceManagerProps) {
  const { items, loading, error, create, update, remove } =
    useAdminResource<Row>(config.table, config.orderBy ?? "sort_order");
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleSubmit(values: Record<string, unknown>) {
    if (editing === "new") {
      await create(values);
    } else if (editing) {
      await update(editing.id, values);
    }
    setEditing(null);
  }

  async function handleDelete(id: string) {
    await remove(id);
    setDeletingId(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
          {config.resourceLabel}
        </h1>
        {editing === null && (
          <button
            onClick={() => setEditing("new")}
            className="btn-fill py-3 text-xs"
          >
            <Plus size={14} strokeWidth={2} />
            Add New
          </button>
        )}
      </div>

      {editing !== null && (
        <div className="mt-6">
          <ResourceForm
            fields={config.fields}
            initialValues={editing === "new" ? {} : editing}
            onCancel={() => setEditing(null)}
            onSubmit={handleSubmit}
          />
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <p className="font-sans text-sm text-charcoal/50">Loading…</p>
        ) : error ? (
          <p className="font-sans text-sm text-red-600">{error}</p>
        ) : items.length === 0 ? (
          <p className="font-sans text-sm text-charcoal/50">
            Nothing here yet — add your first entry.
          </p>
        ) : (
          <ul className="divide-y divide-charcoal/10 border-t border-charcoal/10">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 py-4 first:pt-0"
              >
                {config.imageKey && (
                  <div className="h-14 w-14 flex-none overflow-hidden bg-charcoal/5">
                    {item[config.imageKey] ? (
                      <img
                        src={String(item[config.imageKey])}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-charcoal/20">
                        <ImageOff size={18} strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-sans text-sm font-semibold text-charcoal">
                    {String(item[config.titleKey] ?? "Untitled")}
                  </p>
                  {config.subtitleKey && (
                    <p className="truncate font-sans text-xs text-charcoal/50">
                      {String(item[config.subtitleKey] ?? "")}
                    </p>
                  )}
                </div>

                {config.publishedKey && (
                  <span
                    className={`flex-none font-sans text-[10px] font-semibold uppercase tracking-widest2 ${
                      item[config.publishedKey] ? "text-green-700" : "text-charcoal/30"
                    }`}
                  >
                    {item[config.publishedKey] ? "Published" : "Hidden"}
                  </span>
                )}

                <div className="flex flex-none items-center gap-3">
                  <button
                    onClick={() => setEditing(item)}
                    aria-label="Edit"
                    className="text-charcoal/50 hover:text-charcoal"
                  >
                    <Pencil size={16} strokeWidth={1.5} />
                  </button>
                  {deletingId === item.id ? (
                    <span className="flex items-center gap-2">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="font-sans text-xs font-semibold text-red-600"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setDeletingId(null)}
                        className="font-sans text-xs text-charcoal/50"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      onClick={() => setDeletingId(item.id)}
                      aria-label="Delete"
                      className="text-charcoal/50 hover:text-red-600"
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
