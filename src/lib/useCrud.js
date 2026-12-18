import { useOutletContext } from "react-router-dom";

export function useCrud(key) {
  const { data, setData } = useOutletContext();

  const save = (item) =>
    setData((d) => ({
      ...d,
      [key]: item.id
        ? d[key].map((x) => (x.id === item.id ? item : x))
        : [...d[key], { ...item, id: Math.max(0, ...d[key].map((x) => x.id)) + 1 }],
    }));

  // fk: hapus juga aturan CF yang memakai data ini (sama seperti ON DELETE CASCADE)
  const remove = (id, fk) =>
    setData((d) => ({
      ...d,
      [key]: d[key].filter((x) => x.id !== id),
      ...(fk && { aturan: d.aturan.filter((a) => a[fk] !== id) }),
    }));

  return { data, rows: data[key], save, remove };
}
