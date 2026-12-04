"use client";

import { useState } from "react";
import { CAR_MAKES, DEVICE_TYPES, YEARS } from "@/lib/cars";
import Reveal from "@/components/Reveal";

export default function LampPickerPage() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [customModel, setCustomModel] = useState("");
  const [device, setDevice] = useState("");
  const [year, setYear] = useState("");
  const [vin, setVin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const models = make && CAR_MAKES[make] ? CAR_MAKES[make] : [];
  const isCustomModel = model === "__other__";

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!make || !device || !year) {
      setError("Заполните марку, тип прибора и год выпуска.");
      return;
    }
    const finalModel = isCustomModel ? customModel.trim() : model;
    if (!finalModel) {
      setError("Укажите модель автомобиля.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ make, model: finalModel, device, year, vin: vin.trim() })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Не удалось получить ответ. Попробуйте позже.");
        setResult(data.needsSetup ? { needsSetup: true } : null);
      } else {
        setResult(data);
      }
    } catch {
      setError("Ошибка соединения. Проверьте интернет и попробуйте снова.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <div className="picker">
        <div className="picker__card glass glow-hover">
          <h1 className="text-glow">🤖 Подбор автоламп</h1>
          <p>
            Укажите автомобиль и световой прибор — нейросеть подскажет, какая именно лампа нужна:
            цоколь, мощность, напряжение и тип. Есть лампа на стеллаже мастерской? Заменим на месте.
          </p>

          <form onSubmit={submit}>
            <div className="picker__grid">
              <label>
                Марка автомобиля *
                <select value={make} onChange={(e) => { setMake(e.target.value); setModel(""); }}>
                  <option value="">— выберите марку —</option>
                  {Object.keys(CAR_MAKES).map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>

              {make && models.length > 0 ? (
                <label>
                  Модель *
                  <select value={model} onChange={(e) => setModel(e.target.value)}>
                    <option value="">— выберите модель —</option>
                    {models.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                    <option value="__other__">Другая модель…</option>
                  </select>
                </label>
              ) : (
                <label>
                  Модель *
                  <input
                    type="text"
                    placeholder="Например: Granta"
                    value={isCustomModel ? customModel : model}
                    onChange={(e) => (isCustomModel ? setCustomModel(e.target.value) : setModel(e.target.value))}
                  />
                </label>
              )}

              {isCustomModel && (
                <label>
                  Ваша модель *
                  <input
                    type="text"
                    placeholder="Например: Vesta SW Cross"
                    value={customModel}
                    onChange={(e) => setCustomModel(e.target.value)}
                  />
                </label>
              )}

              <label>
                Тип светового прибора *
                <select value={device} onChange={(e) => setDevice(e.target.value)}>
                  <option value="">— выберите прибор —</option>
                  {DEVICE_TYPES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </label>

              <label>
                Год выпуска *
                <select value={year} onChange={(e) => setYear(e.target.value)}>
                  <option value="">— год —</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </label>

              <label className="full">
                VIN-код (необязательно)
                <input
                  type="text"
                  placeholder="17 символов — повысит точность подбора"
                  maxLength={17}
                  value={vin}
                  onChange={(e) => setVin(e.target.value.toUpperCase())}
                />
              </label>
            </div>

            <button type="submit" className="btn btn--primary btn--wide" disabled={loading}>
              {loading ? "Нейросеть думает…" : "Подобрать лампу"}
            </button>
            {error && <p className="form-error">{error}</p>}
          </form>

          {loading && (
            <div className="picker__loading">
              <div className="spinner" />
              <p>Подбираем лампу… Обычно это занимает 10–30 секунд, изредка до минуты.</p>
            </div>
          )}

          {result && result.needsSetup && (
            <div className="ai-error">
              Подбор через ИИ ещё не настроен. Админistrator может указать API нейросети в панели{" "}
              <a href="/admin">администратора</a> (раздел «Настройки ИИ»).
            </div>
          )}

          {result && !result.needsSetup && (
            <Reveal>
              <div className="ai-result">
                <div className="ai-result__head">
                  <span className="ai-orb" />
                  <h2>Результат подбора</h2>
                </div>
                <div className="ai-result__grid">
                  <div className="ai-result__cell">
                    <span>Цоколь</span>
                    <b>{result.base || "—"}</b>
                  </div>
                  <div className="ai-result__cell">
                    <span>Мощность</span>
                    <b>{result.power || "—"}</b>
                  </div>
                  <div className="ai-result__cell">
                    <span>Напряжение</span>
                    <b>{result.voltage || "—"}</b>
                  </div>
                  <div className="ai-result__cell">
                    <span>Тип лампы</span>
                    <b>{result.type || "—"}</b>
                  </div>
                </div>
                {Array.isArray(result.alternatives) && result.alternatives.length > 0 && (
                  <div className="ai-result__chips">
                    {result.alternatives.map((a) => (
                      <span key={a} className="chip">{a}</span>
                    ))}
                  </div>
                )}
                {result.notes && <p className="ai-result__notes">{result.notes}</p>}
                <p className="form-note">
                  Есть такая лампа на стеллаже? Приезжайте — заменим на месте. Или позвоните:{" "}
                  <a href="tel:+79000000000">+7 (900) 000-00-00</a>
                </p>
              </div>
            </Reveal>
          )}

          <p className="picker__disclaimer">
            ⚠️ Рекомендация носит справочный характер. Перед покупкой сверьте цоколь со старой лампой
            или доверьте проверку мастеру СТО «Автосвет».
          </p>
        </div>
      </div>
    </div>
  );
}
