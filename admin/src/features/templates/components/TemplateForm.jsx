import { useEffect, useState } from "react";

const initialFormData = {
  key: "",
  name: "",
  description: "",
  category: "",
  experience_levels: "",
  preview_image_url: "",
  component_key: "modern",
  is_active: true,
  display_order: 0,
};

function TemplateForm({
  initialData,
  onSubmit,
  onCancel,
  submitting,
}) {
  const [formData, setFormData] = useState(initialFormData);

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        key: initialData.key || "",
        name: initialData.name || "",
        description: initialData.description || "",
        category: initialData.category || "",
        experience_levels:
          initialData.experience_levels?.join(", ") || "",
        preview_image_url: initialData.preview_image_url || "",
        component_key: initialData.component_key || "modern",
        is_active: initialData.is_active ?? true,
        display_order: initialData.display_order ?? 0,
      });
    } else {
      setFormData(initialFormData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : name === "display_order"
            ? value
            : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateData = {
      ...formData,
      description: formData.description.trim() || null,
      experience_levels: formData.experience_levels
        .split(",")
        .map((level) => level.trim())
        .filter(Boolean),
      preview_image_url:
        formData.preview_image_url.trim() || null,
      display_order: Number(formData.display_order),
    };

    onSubmit(templateData);
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-sm font-medium text-slate-700">
          Template Name
        </label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={100}
          className={inputClass}
          placeholder="e.g. Professional Portfolio"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Template Key
        </label>
        <input
          name="key"
          value={formData.key}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={100}
          pattern="[a-z0-9-]+"
          disabled={isEditing}
          className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100`}
          placeholder="e.g. professional-portfolio"
        />
        <p className="mt-1 text-xs text-slate-500">
          Use lowercase letters, numbers, and hyphens only.
          {isEditing && " Template keys cannot be changed."}
        </p>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
          className={inputClass}
          placeholder="Describe this template..."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Category
        </label>
        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={100}
          className={inputClass}
          placeholder="e.g. Software Development"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Experience Levels
        </label>
        <input
          name="experience_levels"
          value={formData.experience_levels}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="e.g. Fresher, Intermediate, Experienced"
        />
        <p className="mt-1 text-xs text-slate-500">
          Separate multiple levels with commas.
        </p>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Component
        </label>
        <select
          name="component_key"
          value={formData.component_key}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="modern">Modern</option>
          <option value="minimal">Minimal</option>
          <option value="creative">Creative</option>
        </select>
        <p className="mt-1 text-xs text-slate-500">
          Only existing frontend components can be selected.
        </p>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Preview Image URL
        </label>
        <input
          type="url"
          name="preview_image_url"
          value={formData.preview_image_url}
          onChange={handleChange}
          className={inputClass}
          placeholder="https://example.com/preview.png"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">
          Display Order
        </label>
        <input
          type="number"
          name="display_order"
          value={formData.display_order}
          onChange={handleChange}
          min={0}
          step={1}
          required
          className={inputClass}
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          name="is_active"
          checked={formData.is_active}
          onChange={handleChange}
          className="h-4 w-4 accent-teal-600"
        />
        Make this template active
      </label>

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
        >
          {submitting
            ? "Saving..."
            : isEditing
              ? "Update Template"
              : "Create Template"}
        </button>
      </div>
    </form>
  );
}

export default TemplateForm;