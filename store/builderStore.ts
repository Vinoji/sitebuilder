import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { BuilderState, PageComponent, PageStructure, ThemeSettings, DeviceMode } from '@/types/builder';
import { generateId, deepClone, DEFAULT_THEME } from '@/lib/utils';

const MAX_HISTORY = 50;

export const useBuilderStore = create<BuilderState>()(
  subscribeWithSelector((set, get) => ({
    currentPage: null,
    sections: [],
    selectedId: null,
    selectedElementKey: null,
    hoveredId: null,
    multiSelected: [],
    deviceMode: 'desktop',
    zoom: 100,
    history: { past: [], present: [], future: [] },
    isDragging: false,
    isPreviewMode: false,
    isSaving: false,
    lastSaved: null,
    isDirty: false,
    activePanel: 'components',
    activeRightPanel: 'properties',
    theme: DEFAULT_THEME,

    setCurrentPage: (page: PageStructure) => {
      set({
        currentPage: page,
        sections: page.sections ?? [],
        isDirty: false,
        history: { past: [], present: page.sections ?? [], future: [] },
      });
    },

    setSections: (sections: PageComponent[]) => {
      set({ sections, isDirty: true });
    },

    addSection: (section: PageComponent, index?: number) => {
      get().pushHistory();
      set((state) => {
        const newSections = [...state.sections];
        if (index !== undefined) {
          newSections.splice(index, 0, section);
        } else {
          newSections.push(section);
        }
        return { sections: newSections, selectedId: section.id, isDirty: true };
      });
    },

    updateSection: (id: string, updates: Partial<PageComponent>) => {
      set((state) => ({
        sections: state.sections.map((s) =>
          s.id === id ? ({ ...s, ...updates } as PageComponent) : s
        ),
        isDirty: true,
      }));
    },

    deleteSection: (id: string) => {
      get().pushHistory();
      set((state) => ({
        sections: state.sections.filter((s) => s.id !== id),
        selectedId: state.selectedId === id ? null : state.selectedId,
        isDirty: true,
      }));
    },

    duplicateSection: (id: string) => {
      get().pushHistory();
      set((state) => {
        const idx = state.sections.findIndex((s) => s.id === id);
        if (idx === -1) return state;
        const clone = deepClone(state.sections[idx]);
        clone.id = generateId();
        const newSections = [...state.sections];
        newSections.splice(idx + 1, 0, clone);
        return { sections: newSections, selectedId: clone.id, isDirty: true };
      });
    },

    moveSection: (fromIndex: number, toIndex: number) => {
      get().pushHistory();
      set((state) => {
        const newSections = [...state.sections];
        const [moved] = newSections.splice(fromIndex, 1);
        newSections.splice(toIndex, 0, moved);
        return { sections: newSections, isDirty: true };
      });
    },

    reorderSections: (sections: PageComponent[]) => {
      set({ sections, isDirty: true });
    },

    selectComponent: (id: string | null) => {
      set({ selectedId: id, selectedElementKey: null, multiSelected: [] });
    },

    selectElement: (sectionId: string, elementKey: string) => {
      set({ selectedId: sectionId, selectedElementKey: elementKey, multiSelected: [] });
    },

    setHovered: (id: string | null) => {
      set({ hoveredId: id });
    },

    setDeviceMode: (mode: DeviceMode) => {
      set({ deviceMode: mode });
    },

    setZoom: (zoom: number) => {
      set({ zoom });
    },

    pushHistory: () => {
      set((state) => {
        const past = [...state.history.past, deepClone(state.sections)];
        if (past.length > MAX_HISTORY) past.shift();
        return {
          history: { past, present: deepClone(state.sections), future: [] },
        };
      });
    },

    undo: () => {
      set((state) => {
        if (state.history.past.length === 0) return state;
        const past = [...state.history.past];
        const previous = past.pop()!;
        return {
          sections: previous,
          history: {
            past,
            present: previous,
            future: [state.sections, ...state.history.future],
          },
          selectedId: null,
          selectedElementKey: null,
          isDirty: true,
        };
      });
    },

    redo: () => {
      set((state) => {
        if (state.history.future.length === 0) return state;
        const [next, ...future] = state.history.future;
        return {
          sections: next,
          history: {
            past: [...state.history.past, state.sections],
            present: next,
            future,
          },
          selectedId: null,
          selectedElementKey: null,
          isDirty: true,
        };
      });
    },

    setDragging: (isDragging: boolean) => {
      set({ isDragging });
    },

    setPreviewMode: (isPreviewMode: boolean) => {
      set({ isPreviewMode, selectedId: null });
    },

    setSaving: (isSaving: boolean) => {
      set({ isSaving });
    },

    markSaved: () => {
      set({ isSaving: false, lastSaved: new Date(), isDirty: false });
    },

    setActivePanel: (panel) => {
      set({ activePanel: panel });
    },

    setActiveRightPanel: (panel) => {
      set({ activeRightPanel: panel });
    },

    updateTheme: (theme: Partial<ThemeSettings>) => {
      set((state) => ({
        theme: { ...state.theme, ...theme },
        isDirty: true,
      }));
    },

    toggleMultiSelect: (id: string) => {
      set((state) => {
        const multi = state.multiSelected.includes(id)
          ? state.multiSelected.filter((i) => i !== id)
          : [...state.multiSelected, id];
        return { multiSelected: multi };
      });
    },

    clearMultiSelect: () => {
      set({ multiSelected: [] });
    },
  }))
);

export const useSelectedSection = () =>
  useBuilderStore((s) =>
    s.sections.find((sec) => sec.id === s.selectedId) ?? null
  );

export const useCanUndo = () =>
  useBuilderStore((s) => s.history.past.length > 0);

export const useCanRedo = () =>
  useBuilderStore((s) => s.history.future.length > 0);
