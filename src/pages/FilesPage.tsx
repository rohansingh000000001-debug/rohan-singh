import React, { useState } from 'react';
import { Download, FileText, Search, Upload } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { SharedFileItem } from '../types';

export function FilesPage() {
  const { files, addFile, downloadFile } = useCommunity();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Sports', 'Meetups', 'Photography', 'Music'];

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toUpperCase() || '';
    const mappedType: SharedFileItem['type'] =
      ext === 'PDF' ? 'PDF' : ext === 'ZIP' ? 'ZIP' : ext === 'PNG' || ext === 'JPG' ? 'IMG' : 'DOC';
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    addFile({
      name: file.name,
      type: mappedType,
      size: sizeLabel,
      category: category === 'All' ? 'Meetups' : category,
    });
  };

  const filtered = files.filter((f) => {
    const matchCat = category === 'All' || f.category === category;
    const matchQuery =
      !search.trim() ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.uploadedBy.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Community Files
          </h1>
          <p className="text-sm text-secondary-text">
            Match schedules, meetup checklists, preset packs aur group documents
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap">
          <Upload className="w-4 h-4" />
          <span>Upload File</span>
          <input type="file" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${
                category === cat
                  ? 'bg-primary-soft text-highlight border border-border-active'
                  : 'bg-card-bg border border-border-subtle text-secondary-text hover:text-main-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-secondary-text absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-card-bg border border-border-subtle text-xs text-main-text focus:outline-none focus:border-primary-accent"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-card-bg border border-border-subtle divide-y divide-border-subtle">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-secondary-text">
            No shared files match your filter.
          </div>
        ) : (
          filtered.map((file) => (
            <div
              key={file.id}
              className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-surface-hover/50 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-xl bg-primary-soft border border-border-active flex items-center justify-center text-highlight font-mono text-xs font-semibold shrink-0">
                  {file.type}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-main-text truncate flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-secondary-text shrink-0" />
                    <span className="truncate">{file.name}</span>
                  </div>
                  <div className="text-xs text-secondary-text mt-0.5 tabular-nums">
                    {file.size} · {file.category} · Shared by {file.uploadedBy} · {file.uploadedAt}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-xs text-muted-text tabular-nums">
                  {file.downloads} downloads
                </span>
                <button
                  type="button"
                  onClick={() => downloadFile(file.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary-bg border border-border-subtle hover:border-border-active text-xs font-semibold text-main-text transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-highlight" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
