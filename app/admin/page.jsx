"use client";

import { Fragment, useEffect, useState } from "react";
import { CATEGORIES, categoryById } from "@/lib/catalog";

let nextLocalId = -1;

export default function AdminPage() {
  const [token, setToken] = useState(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const [aiSettings, setAiSettings] = useState({ baseUrl: "", model: "", systemPrompt: "", apiKey: "", apiKeySet: false, apiKeyPreview: "" });
  const [aiSaved, setAiSaved] = useState(false);
  const [aiSaving, setAiSaving] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("admin_token");
    if (stored) setToken(stored);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch("/api/admin/products", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => Array.isArray(data) && setProducts(data));
    fetch("/api/admin/settings", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data?.ai && setAiSettings((s) => ({ ...s, ...data.ai })));
  }, [token]);

  const login = async (e) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      const { token: newToken } = await res.json();
      sessionStorage.setItem("admin_token", newToken);
      setToken(newToken);
    } else {
      setLoginError("Неверный пароль");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("admin_token");
    setToken(null);
  };

  const saveProducts = async (list) => {
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(list)
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  const updateProduct = (id, field, value) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const updateSpec = (id, key, value) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, specs: { ...(p.specs || {}), [key]: value } } : p
      )
    );
  };

  const removeSpec = (id, key) => {
    setProducts(
      products.map((p) => {
        if (p.id !== id) return p;
        const specs = { ...(p.specs || {}) };
        delete specs[key];
        return { ...p, specs };
      })
    );
  };

  const addSpec = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, specs: { ...(p.specs || {}), "Новая характеристика": "" } } : p
      )
    );
  };

  const changeCategory = (id, categoryId) => {
    const cat = categoryById(categoryId);
    setProducts(
      products.map((p) => {
        if (p.id !== id) return p;
        const specs = {};
        (cat?.specFields || []).forEach((f) => {
          specs[f.key] = p.specs?.[f.key] || "";
        });
        return { ...p, category: categoryId, icon: cat?.icon || p.icon, specs };
      })
    );
  };

  const addProduct = () => {
    const id = nextLocalId--;
    const item = {
      id,
      name: "",
      category: "lamps",
      icon: "💡",
      price: null,
      inStock: true,
      photos: [],
      description: "",
      specs: {}
    };
    setProducts([item, ...products]);
    setExpanded(id);
  };

  const deleteProduct = (id) => {
    if (!confirm("Удалить товар?")) return;
    setProducts(products.filter((p) => p.id !== id));
  };

  const compressImage = (file) =>
    new Promise((resolve, reject) => {
      if (file.type === "image/gif") {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const max = 1400;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Не удалось прочитать изображение"));
      };
      img.src = url;
    });

  const uploadPhoto = async (id, file) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      alert("Файл больше 15 МБ");
      return;
    }
    let dataUrl;
    try {
      dataUrl = await compressImage(file);
    } catch {
      alert("Не удалось прочитать изображение");
      return;
    }
    {

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ data: dataUrl })
      });
      if (res.ok) {
        const { url } = await res.json();
        updateProduct(id, "photos", [...(products.find((p) => p.id === id)?.photos || []), url]);
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.error || "Ошибка загрузки");
      }
    }
  };

  const addPhotoUrl = (id) => {
    const url = prompt("Ссылка на фото (https://…)");
    if (url && url.trim()) {
      updateProduct(id, "photos", [...(products.find((p) => p.id === id)?.photos || []), url.trim()]);
    }
  };

  const removePhoto = (id, index) => {
    const p = products.find((x) => x.id === id);
    const photos = (p?.photos || []).filter((_, i) => i !== index);
    updateProduct(id, "photos", photos);
  };

  const saveAi = async () => {
    setAiSaving(true);
    setAiSaved(false);
    setAiError("");
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ai: aiSettings })
    });
    setAiSaving(false);
    if (res.ok) {
      setAiSaved(true);
      setAiSettings((s) => ({ ...s, apiKey: "" }));
      const fresh = await fetch("/api/admin/settings", { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
      if (fresh?.ai) setAiSettings((s) => ({ ...s, ...fresh.ai }));
      setTimeout(() => setAiSaved(false), 2500);
    } else {
      setAiError("Не удалось сохранить настройки");
    }
  };

  if (!token) {
    return (
      <div className="container section">
        <form className="admin-login glass" onSubmit={login}>
          <h1>Панель администратора</h1>
          <p>Вход только для владельца мастерской.</p>
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn btn--primary btn--wide">Войти</button>
          {loginError && <p className="form-error">{loginError}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="container section admin">
      <div className="admin-toolbar">
        <h1>Панель администратора</h1>
        <div className="admin-actions">
          <button className={`btn btn--small ${tab === "products" ? "btn--primary" : "btn--ghost"}`} onClick={() => setTab("products")}>
            Товары
          </button>
          <button className={`btn btn--small ${tab === "ai" ? "btn--primary" : "btn--ghost"}`} onClick={() => setTab("ai")}>
            Настройки ИИ
          </button>
          <button className="btn btn--ghost btn--small" onClick={logout}>Выйти</button>
        </div>
      </div>

      {tab === "products" && (
        <>
          <div className="admin-toolbar">
            <p>
              Всего товаров: <b>{products.length}</b>
              {saved && <span className="form-success"> ✓ Сохранено</span>}
            </p>
            <div className="admin-actions">
              <button className="btn btn--outline btn--small" onClick={addProduct}>+ Добавить товар</button>
              <button className="btn btn--primary btn--small" onClick={() => saveProducts(products)} disabled={saving}>
                {saving ? "Сохранение…" : "Сохранить всё"}
              </button>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Товар</th>
                <th>Категория</th>
                <th>Цена, ₽</th>
                <th>В наличии</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <Fragment key={p.id}>
                  <tr>
                    <td>
                      <button className="admin-name-btn" onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                        {expanded === p.id ? "▾" : "▸"} {p.name || "(без названия)"}
                      </button>
                    </td>
                    <td>{categoryById(p.category)?.name || p.category}</td>
                    <td>{p.price ?? "—"}</td>
                    <td>
                      <input type="checkbox" checked={Boolean(p.inStock)} onChange={(e) => updateProduct(p.id, "inStock", e.target.checked)} />
                    </td>
                    <td>
                      <button className="btn btn--danger btn--small" onClick={() => deleteProduct(p.id)}>Удалить</button>
                    </td>
                  </tr>
                  {expanded === p.id && (
                    <tr>
                      <td colSpan={5}>
                        <div className="admin-editor glass">
                          <h3>Редактирование: {p.name || "новый товар"}</h3>
                          <div className="form-grid">
                            <label>
                              Название
                              <input type="text" value={p.name || ""} onChange={(e) => updateProduct(p.id, "name", e.target.value)} />
                            </label>
                            <label>
                              Категория
                              <select value={p.category} onChange={(e) => changeCategory(p.id, e.target.value)}>
                                {CATEGORIES.map((c) => (
                                  <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                                ))}
                              </select>
                            </label>
                            <label>
                              Цена, ₽ (пусто = «Цену уточняйте»)
                              <input
                                type="number"
                                min="0"
                                value={p.price ?? ""}
                                onChange={(e) => updateProduct(p.id, "price", e.target.value === "" ? null : Number(e.target.value))}
                              />
                            </label>
                            <label>
                              Иконка-заглушка (эмодзи)
                              <input type="text" value={p.icon || ""} onChange={(e) => updateProduct(p.id, "icon", e.target.value)} />
                            </label>
                          </div>

                          <label>
                            Описание
                            <textarea rows={3} value={p.description || ""} onChange={(e) => updateProduct(p.id, "description", e.target.value)} />
                          </label>

                          <label className="stock-toggle">
                            <input type="checkbox" checked={Boolean(p.inStock)} onChange={(e) => updateProduct(p.id, "inStock", e.target.checked)} />
                            Есть в наличии
                          </label>

                          <h4>Фотографии</h4>
                          <div className="photo-list">
                            {(p.photos || []).map((src, i) => (
                              <div key={src + i} className="photo-row">
                                <img src={src} alt="" />
                                <button className="btn btn--danger btn--small" onClick={() => removePhoto(p.id, i)}>✕</button>
                              </div>
                            ))}
                          </div>
                          <div className="photo-row">
                            <input type="file" accept="image/*" onChange={(e) => uploadPhoto(p.id, e.target.files[0])} />
                            <button className="btn btn--ghost btn--small" onClick={() => addPhotoUrl(p.id)}>Добавить по ссылке</button>
                          </div>

                          <h4>Характеристики категории «{categoryById(p.category)?.name}»</h4>
                          {Object.entries(p.specs || {}).map(([key, value]) => (
                            <div key={key} className="spec-row">
                              <input
                                type="text"
                                value={key}
                                onChange={(e) => {
                                  const oldKey = key;
                                  const newKey = e.target.value;
                                  const specs = { ...(p.specs || {}) };
                                  const keys = Object.keys(specs);
                                  const rebuilt = {};
                                  keys.forEach((k) => {
                                    rebuilt[k === oldKey ? newKey : k] = specs[k];
                                  });
                                  updateProduct(p.id, "specs", rebuilt);
                                }}
                              />
                              <input type="text" value={value} onChange={(e) => updateSpec(p.id, key, e.target.value)} />
                              <button className="btn btn--danger btn--small" onClick={() => removeSpec(p.id, key)}>✕</button>
                            </div>
                          ))}
                          <button className="btn btn--ghost btn--small" onClick={() => addSpec(p.id)}>+ Добавить характеристику</button>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </>
      )}

      {tab === "ai" && (
        <div className="admin-editor glass">
          <h3>Настройки нейросети (подбор автоламп)</h3>
          <p>
            Подойдёт любой OpenAI-совместимый API. Пример baseUrl: <code>https://api.openai.com/v1</code>.
            Пока настройки не заполнены, вкладка «Подбор ламп» на сайте покажет сообщение о настройке.
          </p>
          <div className="form-grid">
            <label>
              Base URL
              <input
                type="text"
                placeholder="https://api.openai.com/v1"
                value={aiSettings.baseUrl || ""}
                onChange={(e) => setAiSettings({ ...aiSettings, baseUrl: e.target.value })}
              />
            </label>
            <label>
              Модель
              <input
                type="text"
                placeholder="gpt-4o-mini"
                value={aiSettings.model || ""}
                onChange={(e) => setAiSettings({ ...aiSettings, model: e.target.value })}
              />
            </label>
            <label>
              API-ключ {aiSettings.apiKeySet ? `(сохранён: ${aiSettings.apiKeyPreview})` : "(не задан)"}
              <input
                type="password"
                placeholder={aiSettings.apiKeySet ? "Введите новый ключ, чтобы заменить" : "sk-…"}
                value={aiSettings.apiKey || ""}
                onChange={(e) => setAiSettings({ ...aiSettings, apiKey: e.target.value })}
              />
            </label>
          </div>
          <label>
            Системный промпт
            <textarea
              rows={8}
              value={aiSettings.systemPrompt || ""}
              onChange={(e) => setAiSettings({ ...aiSettings, systemPrompt: e.target.value })}
            />
          </label>
          <div className="admin-actions">
            <button className="btn btn--primary" onClick={saveAi} disabled={aiSaving}>
              {aiSaving ? "Сохранение…" : "Сохранить настройки"}
            </button>
            {aiSaved && <span className="form-success">✓ Настройки сохранены</span>}
            {aiError && <span className="form-error">{aiError}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
