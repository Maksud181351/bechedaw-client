"use client";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "./auth-client";

export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
let cache = { token: null, at: 0 };

async function getToken() {
  if (cache.token && Date.now() - cache.at < 10 * 60 * 1000) return cache.token;
  const { data } = await authClient.token();
  cache = { token: data?.token || null, at: Date.now() };
  return cache.token;
}
export const clearToken = () => (cache = { token: null, at: 0 });

export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) { const t = await getToken(); if (t) headers.Authorization = `Bearer ${t}`; }
  let res;
  try { res = await fetch(`${API}/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
  catch { throw new Error("Cannot reach the server. Please check your connection."); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
export const publicApi = (path, opts = {}) => api(path, { ...opts, auth: false });

// tiny data hook: useFetch("/path") -> { data, loading, error, reload }
export function useFetch(path, { auth = true } = {}) {
  const [state, setState] = useState({ data: null, loading: !!path, error: null });
  const load = useCallback(async () => {
    if (!path) return;
    setState((s) => ({ ...s, loading: true, error: null }));
    try { setState({ data: await api(path, { auth }), loading: false, error: null }); }
    catch (e) { setState({ data: null, loading: false, error: e.message }); }
  }, [path, auth]);
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}

export const fileToBase64 = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
export async function uploadImage(file) {
  if (file.size > 4 * 1024 * 1024) throw new Error("Image must be under 4MB");
  const { url } = await api("/upload", { method: "POST", body: { image: await fileToBase64(file) } });
  return url;
}
export const taka = (n) => "৳" + Number(n || 0).toLocaleString("en-BD");
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "-");
