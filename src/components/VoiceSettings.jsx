import React from 'react';
import { Settings } from 'lucide-react';

export default function VoiceSettings({
  isOpen,
  onToggle,
  voices,
  settings,
  onUpdateSettings,
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        title="Voice Settings"
        aria-label="Voice Settings"
        aria-expanded={isOpen}
        className={`p-1.5 rounded-lg border text-xs transition-colors ${
          isOpen
            ? 'bg-blue-50 border-blue-200 text-[#2563EB]'
            : 'bg-white border-[#E4E4E7] text-[#71717A] hover:text-[#18181B]'
        }`}
      >
        <Settings className="w-3.5 h-3.5" />
      </button>

      {isOpen && (
        <div className="mt-3 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg p-4 space-y-3 text-xs">
          <div className="font-semibold text-[#18181B]">Voice Settings</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1 block">
              <span className="text-[#71717A] block">Voice</span>
              <select
                value={settings.voiceURI}
                onChange={(e) => onUpdateSettings({ voiceURI: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E4E4E7] bg-white text-[#18181B]"
              >
                <option value="">System Default</option>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </label>

            <div className="space-y-1">
              <span className="text-[#71717A] block">Speed</span>
              <div className="grid grid-cols-3 gap-1">
                {['slow', 'normal', 'fast'].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => onUpdateSettings({ speed: spd })}
                    className={`py-1.5 rounded-lg border capitalize font-medium transition-colors ${
                      settings.speed === spd
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-white border-[#E4E4E7] text-[#18181B]'
                    }`}
                  >
                    {spd}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[#71717A]">
              <span>Volume</span>
              <span>{Math.round(settings.volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.volume}
              onChange={(e) =>
                onUpdateSettings({ volume: Number(e.target.value) })
              }
              className="w-full accent-[#2563EB]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={(e) =>
                  onUpdateSettings({ enabled: e.target.checked })
                }
                className="accent-[#2563EB]"
              />
              <span className="text-[#18181B]">Enable voice responses</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoSpeak}
                onChange={(e) =>
                  onUpdateSettings({ autoSpeak: e.target.checked })
                }
                className="accent-[#2563EB]"
              />
              <span className="text-[#18181B]">Auto-speak AI answers</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
