
import { useEffect, useState } from "react";
import { RefreshCw, Layers, Plus, X, Pencil } from "lucide-react";

import {
  getAllTemplates,
  createTemplate,
  updateTemplate,
} from "../../services/template.api";

import TemplateForm from "./components/TemplateForm";

function TemplateManagementPage() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);

  // Fetch templates from the backend
  const fetchTemplates = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllTemplates();
      setTemplates(response.data || []);
    } catch (error) {
      setError(error.message || "Failed to load templates.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  // Open create modal
  const handleOpenCreateForm = () => {
    setEditingTemplate(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Open edit modal
  const handleOpenEditForm = (template) => {
    setEditingTemplate(template);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Close modal
  const handleCloseForm = () => {
    if (submitting) return;

    setShowForm(false);
    setEditingTemplate(null);
    setError("");
  };

  // Create template
  const handleCreateTemplate = async (templateData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await createTemplate(templateData);

      setSuccess("Template created successfully.");
      setShowForm(false);
      setEditingTemplate(null);

      await fetchTemplates();
    } catch (error) {
      setError(error.message || "Failed to create template.");
    } finally {
      setSubmitting(false);
    }
  };

  // Update template
  const handleUpdateTemplate = async (templateData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await updateTemplate(editingTemplate.id, templateData);

      setSuccess("Template updated successfully.");
      setShowForm(false);
      setEditingTemplate(null);

      await fetchTemplates();
    } catch (error) {
      setError(error.message || "Failed to update template.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Template Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage portfolio templates available on Portlify.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={fetchTemplates}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpenCreateForm}
            className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <Plus size={16} />
            Add Template
          </button>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <p className="rounded-lg bg-teal-50 p-3 text-sm text-teal-700">
          {success}
        </p>
      )}

      {/* Error Message */}
      {error && !showForm && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Templates Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-200 p-5">
          <div className="rounded-xl bg-teal-50 p-3">
            <Layers size={21} className="text-teal-700" />
          </div>

          <div>
            <h2 className="font-semibold text-slate-800">
              Portfolio Templates
            </h2>

            <p className="text-sm text-slate-500">
              {templates.length} templates found
            </p>
          </div>
        </div>

        {loading ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Loading templates...
          </p>
        ) : templates.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No templates found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Template</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Component</th>
                  <th className="px-6 py-4 font-medium">Order</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {templates.map((template) => (
                  <tr key={template.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {template.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {template.key}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {template.category}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {template.component_key}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {template.display_order}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          template.is_active
                            ? "bg-teal-50 text-teal-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {template.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleOpenEditForm(template)}
                        className="flex items-center gap-2 rounded-lg border border-teal-200 px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingTemplate
                    ? "Edit Template"
                    : "Add New Template"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {editingTemplate
                    ? "Update the portfolio template details."
                    : "Configure a new portfolio template."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                disabled={submitting}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form Error */}
            {error && (
              <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <TemplateForm
              initialData={editingTemplate}
              onSubmit={
                editingTemplate
                  ? handleUpdateTemplate
                  : handleCreateTemplate
              }
              onCancel={handleCloseForm}
              submitting={submitting}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default TemplateManagementPage;
