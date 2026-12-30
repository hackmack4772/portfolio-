import { doc, getDoc, collection, getDocs } from "firebase/firestore/lite";
import { db } from "../config/firebase";
const readDoc = (...path) =>
  getDoc(doc(db, ...path)).then((s) => (s.exists() ? s.data() : undefined));
const readCollection = (ref) =>
  getDocs(ref).then((s) => s.docs.map((d) => ({ id: d.id, ...d.data() })));
export async function fetchPortfolio() {
  const tasks = {
    about: readDoc("content", "about"),
    contact: readDoc("content", "contact"),
    skills: readCollection(collection(db, "skills")).then((s) =>
      s.sort((a, b) => (a.order || 0) - (b.order || 0)),
    ),
    projects: readCollection(
      collection(db, "hackmack", "user_projects", "projectsData"),
    ),
  };
  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/admin")
  )
    tasks.colors = readDoc("settings", "colors");
  const keys = Object.keys(tasks);
  const result = await Promise.allSettled(Object.values(tasks));
  return {
    complete: result.every((r) => r.status === "fulfilled"),
    data: Object.fromEntries(
      result.flatMap((r, i) =>
        r.status === "fulfilled" && r.value !== undefined
          ? [[keys[i], r.value]]
          : [],
      ),
    ),
  };
}
