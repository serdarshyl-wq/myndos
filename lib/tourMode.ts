// Section 3's mode. Touch screens, small processors (4 logical cores or fewer)
// and data saver get the image tour; everything else the 3D one. Decided by a
// <head> script before the first paint (app/layout.tsx), so for the image tour
// three.js and its files are never fetched. Read through hooks/useTourMode.
export type TourMode = "3d" | "images";

export const TOUR_MODE_SCRIPT = `try{var n=navigator,c=n.connection;document.documentElement.dataset.tourMode=matchMedia("(pointer: coarse)").matches||(n.hardwareConcurrency||8)<=4||(c&&c.saveData)?"images":"3d"}catch(e){}`;
