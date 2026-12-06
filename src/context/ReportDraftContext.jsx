import { createContext, useCallback, useContext, useState } from 'react';

const DEFAULT_LOCATION = {
  address: 'Main Boulevard, Faisalabad',
  landmark: 'Near the main bus stop · Punjab, Pakistan',
  latitude: 31.418,
  longitude: 73.079,
  pinX: 52,
  pinY: 54,
  confirmed: false,
  source: 'default',
};

const INITIAL_DRAFT = {
  category: '',
  title: '',
  description: '',
  landmark: '',
  photos: [], // [{ id, file, previewUrl, name, size }]
  location: { ...DEFAULT_LOCATION },
};

const ReportDraftContext = createContext(null);

export function ReportDraftProvider({ children }) {
  const [draft, setDraft] = useState(INITIAL_DRAFT);

  const updateDraft = useCallback((patch) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateLocation = useCallback((patch) => {
    setDraft((prev) => ({
      ...prev,
      location: { ...prev.location, ...patch },
    }));
  }, []);

  const addPhotos = useCallback((items) => {
    setDraft((prev) => ({
      ...prev,
      photos: [...prev.photos, ...items].slice(0, 4),
    }));
  }, []);

  const removePhoto = useCallback((id) => {
    setDraft((prev) => {
      const target = prev.photos.find((p) => p.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return {
        ...prev,
        photos: prev.photos.filter((p) => p.id !== id),
      };
    });
  }, []);

  function hasUnsavedWork() {
    return Boolean(
      draft.category ||
        draft.title.trim() ||
        draft.description.trim() ||
        draft.landmark.trim() ||
        draft.photos.length > 0,
    );
  }

  const resetDraft = useCallback(() => {
    setDraft((prev) => {
      prev.photos.forEach((p) => {
        if (p.previewUrl) URL.revokeObjectURL(p.previewUrl);
      });
      return {
        ...INITIAL_DRAFT,
        location: { ...DEFAULT_LOCATION },
      };
    });
  }, []);

  return (
    <ReportDraftContext.Provider
      value={{
        draft,
        updateDraft,
        updateLocation,
        addPhotos,
        removePhoto,
        hasUnsavedWork,
        resetDraft,
      }}
    >
      {children}
    </ReportDraftContext.Provider>
  );
}

export function useReportDraft() {
  const ctx = useContext(ReportDraftContext);
  if (!ctx) throw new Error('useReportDraft must be used inside ReportDraftProvider');
  return ctx;
}
