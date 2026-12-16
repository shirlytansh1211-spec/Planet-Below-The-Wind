import React, { useState } from 'react';
import {
  FESTIVAL_EVENTS,
  MALAY_PHRASES,
  SABAH_PLACES,
  SABAH_WEATHER_SPOTS,
} from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { SupportMessage } from '../types';
import { ResilientImage } from './ResilientImage';

export function NotificationsModal() {
  const {
    isNotificationsOpen,
    setNotificationsOpen,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
  } = useTravel();

  if (!isNotificationsOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-title"
      onClick={() => setNotificationsOpen(false)}
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-xl max-h-[80vh]"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <h2 id="notif-title" className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            通知中心
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="font-label text-label-sm text-light-primary dark:text-dark-primary px-2 py-1"
            >
              全部已讀
            </button>
            <button
              type="button"
              onClick={() => setNotificationsOpen(false)}
              aria-label="關閉通知中心"
              className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex flex-col gap-gutter-sm">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => markNotificationRead(n.id)}
              className={`text-left p-gutter-md rounded-md border transition-colors ${
                n.read
                  ? 'bg-light-surface-container-low/60 dark:bg-dark-surface-container/50 border-light-outline-variant/40 dark:border-dark-outline-variant/40'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-primary/40 dark:border-dark-primary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {n.title}
                </span>
                {!n.read && (
                  <span className="px-2 py-0.5 rounded-full bg-accent-coral text-white font-label text-[11px] shrink-0">
                    未讀
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {n.body}
              </p>
              <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline block mt-1.5">
                {n.time}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SupportModal() {
  const { isSupportOpen, setSupportOpen } = useTravel();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 'm-init',
      text: '哈囉！我是沙巴旅遊小幫手。無論是飯店入住、仙本那跳島船班，或是美食路線疑問，都可以隨時問我喔！',
      isUser: false,
      time: '線上顧問',
    },
  ]);

  if (!isSupportOpen) return null;

  const sendQuery = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const userMsg: SupportMessage = {
      id: `u-${Date.now()}`,
      text: trimmed,
      isUser: true,
      time: '剛剛',
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    window.setTimeout(() => {
      let reply = `已收到您的詢問：「${trimmed}」。通常提前 24 小時可免費調整，如需專人協助請提供訂單編號，沙巴客服專員將立即為您處理。`;
      if (trimmed.includes('跳島')) {
        reply = '仙本那敦沙卡蘭海洋公園每日上島名額有限，建議至少提前 3–5 天預約，並務必攜帶運動鞋登珍珠島。';
      } else if (trimmed.includes('接送')) {
        reply = '亞庇機場 (BKI) 至市區飯店車程約 15–20 分鐘，您可提前預約專車接機或現場使用 Grab 叫車（約 RM 15–22）。';
      } else if (trimmed.includes('下雨') || trimmed.includes('改期')) {
        reply = '若遇海象不佳或馬來西亞海事局發布停航通知，跳島行程可免費改期或全額退款，請放心預訂！';
      }
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, text: reply, isUser: false, time: '即時回覆' },
      ]);
    }, 260);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-title"
      onClick={() => setSupportOpen(false)}
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-xl max-h-[85vh]"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                support_agent
              </span>
            </span>
            <div>
              <h3 id="support-title" className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                瘋夏猩球 · 線上客服
              </h3>
              <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
                沙巴在地旅遊顧問 · 即時回覆
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSupportOpen(false)}
            aria-label="關閉客服視窗"
            className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm overflow-y-auto max-h-64 pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-gutter-md rounded-md font-body text-body-sm max-w-[85%] ${
                msg.isUser
                  ? 'self-end bg-light-primary text-light-on-primary'
                  : 'self-start bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-gutter-xs">
          {[
            { label: '仙本那跳島預約', q: '仙本那跳島需要提前多久預約？' },
            { label: '飯店接送安排', q: '亞庇飯店接送機怎麼安排？' },
            { label: '下雨天改期政策', q: '下雨天行程可以免費改期嗎？' },
          ].map((faq) => (
            <button
              key={faq.label}
              type="button"
              onClick={() => sendQuery(faq.q)}
              className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary font-label text-label-sm"
            >
              {faq.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery(input);
          }}
          className="flex items-center gap-gutter-sm pt-gutter-xs"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="輸入你想詢問的問題..."
            className="flex-1 px-gutter-md py-gutter-sm rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
          />
          <button
            type="submit"
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
          >
            送出
          </button>
        </form>
      </div>
    </div>
  );
}

export function AddPlanModal() {
  const { isAddPlanOpen, setAddPlanOpen, selectedPlanDay, addItineraryItem } = useTravel();
  const [type, setType] = useState<'hotel' | 'activity'>('activity');
  const [time, setTime] = useState('');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  if (!isAddPlanOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addItineraryItem({
      day: selectedPlanDay,
      type,
      time: time.trim() || '待定',
      title: title.trim(),
      note: note.trim() || '已新增至行程',
    });
    setTitle('');
    setNote('');
    setTime('');
    setAddPlanOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
      onClick={() => setAddPlanOpen(false)}
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <h3 id="plan-modal-title" className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            新增 12月{selectedPlanDay}日 行程
          </h3>
          <button
            type="button"
            onClick={() => setAddPlanOpen(false)}
            aria-label="關閉新增行程"
            className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex gap-gutter-sm">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'hotel' | 'activity')}
              aria-label="行程類型"
              className="px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="hotel">飯店預訂</option>
              <option value="activity">預約項目</option>
            </select>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="時間 (如 19:00)"
              className="w-36 px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="輸入飯店名稱或預約項目 (如 丹絨亞路看夕陽)"
            className="px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
          />
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="備註資訊 (如 已確認訂單 / 含接駁)"
            className="px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
          />
          <button
            type="submit"
            className="w-full py-gutter-sm min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
          >
            儲存到當天行程
          </button>
        </form>
      </div>
    </div>
  );
}

export function TravelToolsModal() {
  const {
    activeTool,
    closeTool,
    offlineSavedIds,
    toggleOfflineGuide,
    openPlaceDetail,
    packingList,
    togglePackingItem,
    addPackingItem,
    isDarkMode,
    toggleDarkMode,
    showToast,
  } = useTravel();

  const [myrAmount, setMyrAmount] = useState('100');
  const [newPackText, setNewPackText] = useState('');
  const [newPackCat, setNewPackCat] = useState('海島裝備');

  if (!activeTool) return null;

  const numericMyr = Math.max(0, Number(myrAmount) || 0);
  const twdRate = 7.18;
  const hkdRate = 1.75;
  const usdRate = 0.225;

  const speakPhrase = (phrase: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(phrase);
      utter.lang = 'ms-MY';
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
      showToast(`發音播放：${phrase}`);
    } else {
      showToast(`馬來語：${phrase}`);
    }
  };

  const titles: Record<string, string> = {
    offline: '離線攻略管理',
    currency: '馬幣即時匯率換算',
    weather: '沙巴分區即時天氣',
    packing: '沙巴旅行行前清單',
    phrasebook: '馬來語常用問候語小卡',
    calendar: '沙巴文化與節慶行事曆',
    settings: '偏好設定',
    about: '關於「瘋夏猩球」',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-modal-title"
      onClick={closeTool}
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl p-gutter-lg md:p-6 flex flex-col gap-gutter-md shadow-xl max-h-[85vh]"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <h2 id="tool-modal-title" className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {titles[activeTool]}
          </h2>
          <button
            type="button"
            onClick={closeTool}
            aria-label="關閉視窗"
            className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 flex flex-col gap-gutter-md pr-1">
          {activeTool === 'currency' && (
            <div className="flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60">
                <label htmlFor="myr-input" className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-1">
                  輸入馬來西亞令吉 (MYR / RM)
                </label>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-headline-md text-light-primary dark:text-dark-primary">RM</span>
                  <input
                    id="myr-input"
                    type="number"
                    min="0"
                    value={myrAmount}
                    onChange={(e) => setMyrAmount(e.target.value)}
                    className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {[20, 50, 100, 300, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMyrAmount(String(preset))}
                      className="px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors"
                    >
                      RM {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-gutter-sm text-center">
                <div className="p-gutter-md rounded-md bg-light-primary/10 dark:bg-dark-primary/15">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                    新台幣 TWD
                  </span>
                  <span className="font-mono text-title-md font-bold text-light-primary dark:text-dark-primary tabular-nums mt-1 block">
                    {(numericMyr * twdRate).toFixed(0)}
                  </span>
                </div>
                <div className="p-gutter-md rounded-md bg-light-secondary-container/50 dark:bg-dark-secondary-container/30">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                    港幣 HKD
                  </span>
                  <span className="font-mono text-title-md font-bold text-light-secondary dark:text-dark-secondary tabular-nums mt-1 block">
                    {(numericMyr * hkdRate).toFixed(1)}
                  </span>
                </div>
                <div className="p-gutter-md rounded-md bg-light-tertiary-container/50 dark:bg-dark-tertiary-container/30">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                    美金 USD
                  </span>
                  <span className="font-mono text-title-md font-bold text-light-tertiary dark:text-dark-tertiary tabular-nums mt-1 block">
                    {(numericMyr * usdRate).toFixed(2)}
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                參考匯率：1 MYR ≈ {twdRate} TWD · 亞庇默迪卡商場 (Wisma Merdeka) 換匯通常最優惠。
              </p>
            </div>
          )}

          {activeTool === 'weather' && (
            <div className="flex flex-col gap-gutter-sm">
              {SABAH_WEATHER_SPOTS.map((spot) => (
                <div
                  key={spot.city}
                  className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-md">
                    <span className="w-11 h-11 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {spot.icon}
                      </span>
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {spot.city}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {spot.condition}
                      </p>
                      <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline">
                        降雨機率 {spot.rainChance} · 日落 {spot.sunset}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums block">
                      {spot.temp}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {spot.range}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTool === 'packing' && (
            <div className="flex flex-col gap-gutter-md">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addPackingItem(newPackText, newPackCat);
                  setNewPackText('');
                }}
                className="flex gap-gutter-xs"
              >
                <select
                  value={newPackCat}
                  onChange={(e) => setNewPackCat(e.target.value)}
                  aria-label="物品分類"
                  className="px-2 py-2 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-sm"
                >
                  <option value="海島裝備">海島裝備</option>
                  <option value="證件財物">證件財物</option>
                  <option value="衣物防蚊">衣物防蚊</option>
                </select>
                <input
                  type="text"
                  value={newPackText}
                  onChange={(e) => setNewPackText(e.target.value)}
                  placeholder="新增行前必帶物品..."
                  className="flex-1 px-3 py-2 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-sm"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
                >
                  新增
                </button>
              </form>

              <div className="flex flex-col gap-gutter-xs">
                {packingList.map((pk) => (
                  <button
                    key={pk.id}
                    type="button"
                    onClick={() => togglePackingItem(pk.id)}
                    className="w-full text-left p-gutter-sm rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container flex items-center gap-gutter-sm hover:bg-light-surface-container transition-colors"
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        pk.checked
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'border-2 border-light-outline dark:border-dark-outline text-transparent'
                      }`}
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        check
                      </span>
                    </span>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`font-body text-body-sm block ${
                          pk.checked
                            ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {pk.label}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-light-outline dark:text-dark-outline shrink-0">
                      {pk.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTool === 'offline' && (
            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                出海跳島或前往神山訊號較弱區域時，可提前將攻略離線儲存至裝置。
              </p>
              {SABAH_PLACES.map((place) => {
                const downloaded = offlineSavedIds.includes(place.id);
                return (
                  <div
                    key={place.id}
                    className="p-gutter-sm rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between gap-gutter-sm"
                  >
                    <div
                      onClick={() => {
                        closeTool();
                        openPlaceDetail(place);
                      }}
                      className="flex items-center gap-gutter-sm flex-1 min-w-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={place.image}
                        alt={place.title}
                        className="w-12 h-12 rounded-sm object-cover shrink-0"
                        fallbackLabel={place.title}
                      />
                      <div className="min-w-0">
                        <h3 className="font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                          {place.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          {place.subtitle}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleOfflineGuide(place.id)}
                      className={`px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                        downloaded
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {downloaded ? '已離線儲存' : '下載離線'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTool === 'phrasebook' && (
            <div className="flex flex-col gap-gutter-sm">
              {MALAY_PHRASES.map((p) => (
                <div
                  key={p.malay}
                  className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between gap-gutter-md"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-title text-title-md text-light-primary dark:text-dark-primary">
                        {p.malay}
                      </span>
                      <span className="font-body text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {p.meaning}
                      </span>
                    </div>
                    <p className="font-mono text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      諧音：{p.phonetic} · {p.context}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakPhrase(p.malay)}
                    aria-label={`播放 ${p.malay}`}
                    className="w-10 h-10 rounded-full bg-light-primary/10 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0 hover:bg-light-primary hover:text-light-on-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      volume_up
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTool === 'calendar' && (
            <div className="flex flex-col gap-gutter-sm">
              {FESTIVAL_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                      {ev.month}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {ev.location}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {ev.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 leading-relaxed">
                    {ev.desc}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTool === 'settings' && (
            <div className="flex flex-col gap-gutter-md">
              <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between">
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    深色夜間模式
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    夜間瀏覽沙巴攻略更護眼
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isDarkMode}
                  onClick={toggleDarkMode}
                  className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                    isDarkMode ? 'bg-light-primary justify-end' : 'bg-light-outline-variant justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>
              <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  離線儲存狀態
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  目前所有行程計畫、願望清單與行前清單皆已自動儲存於本機瀏覽器。
                </p>
              </div>
            </div>
          )}

          {activeTool === 'about' && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                「瘋夏猩球 · Planet below the wind」專為熱愛東南亞海島與自然生態的旅人打造，整合亞庇市區美食、仙本那跳島攻略、神山國家公園路線以及個人化 5天4夜行程行事曆。
              </p>
              <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  風下之鄉 · Land Below the Wind
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  沙巴位於颱風帶以南，終年風平浪靜、陽光和煦，擁有世界級潛水勝地與珍貴熱帶雨林。
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
