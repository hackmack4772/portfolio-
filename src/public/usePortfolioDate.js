import { useSyncExternalStore } from "react";
import { calculateExperience } from "../utils/experience";
const subscribe = () => () => {};
const now = () => new Date().getFullYear();
const years = () => calculateExperience().displayYears;
const initialYear = () =>
  typeof document === "undefined"
    ? now()
    : Number(document.documentElement.dataset.buildYear) || now();
const initialExperience = () =>
  typeof document === "undefined"
    ? years()
    : document.documentElement.dataset.buildExperience || years();
export const useCurrentYear = () =>
  useSyncExternalStore(subscribe, now, initialYear);
export const useExperience = () =>
  useSyncExternalStore(subscribe, years, initialExperience);
