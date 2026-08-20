import React, { useState } from 'react';
import { X, Key, ShieldCheck, ExternalLink, Activity, CheckCircle2, AlertCircle, RefreshCw, Database } from 'lucide-react';

interface ApiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  accountKey: string;
  onSaveAccountKey: (key: string) => void;
  onTestConnection: (key: string) => Promise<any>;
}

export const ApiSettingsModal: React.FC<ApiSettingsModalProps> = ({
  isOpen,
  onClose,
  accountKey,
  onSaveAccountKey,
  onTestConnection,
}) => {
  const [inputKey, setInputKey] = useState(accountKey);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success?: boolean;
    status?: number;
    latencyMs?: number;
    carparkCount?: number;
    message?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveAccountKey(inputKey.trim());
    onClose();
  };

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await onTestConnection(inputKey.trim());
      setTestResult(res);
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'Connection failed'
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-950/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-snug">LTA DataMall v2 API Settings</h2>
              <p className="text-xs text-slate-400">Singapore Land Transport Authority Feed</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-300 font-semibold">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Database className="w-4 h-4" /> API Endpoint
              </span>
              <a
                href="https://datamall.lta.gov.sg/content/datamall/en/dynamic-data.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-sky-400 hover:underline flex items-center gap-1"
              >
                <span>LTA Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="font-mono text-[11px] text-slate-300 bg-slate-900 p-2 rounded-lg border border-slate-800 break-all select-all">
              https://datamall2.mytransport.sg/ltaodataservice/CarParkAvailabilityv2
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Provides real-time carpark availability updated at 1-minute intervals for major shopping malls, business centers, HDB hubs, and downtown developments.
            </p>
          </div>

          {/* AccountKey Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-200">
              Personal LTA AccountKey (Optional Override)
            </label>
            <input
              type="text"
              placeholder="Enter LTA AccountKey or configure LTA_DATAMALL_API_KEY..."
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            <p className="text-[11px] text-slate-400">
              The backend server automatically passes <code className="text-emerald-400 font-mono bg-slate-950 px-1 py-0.5 rounded border border-slate-800">AccountKey: &lt;key&gt;</code> to the LTA DataMall v2 API using your environment variable <code className="text-slate-300 font-mono">LTA_DATAMALL_API_KEY</code>.
            </p>
          </div>

          {/* Test Connection Button & Result */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTest}
                disabled={isTesting || !inputKey.trim()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
              >
                <Activity className={`w-3.5 h-3.5 text-amber-400 ${isTesting ? 'animate-spin' : ''}`} />
                <span>{isTesting ? 'Testing Endpoint...' : 'Test LTA Connection'}</span>
              </button>
            </div>

            {testResult && (
              <div
                className={`p-3 rounded-xl border text-xs leading-relaxed ${
                  testResult.success
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/50 text-rose-300'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1">
                  {testResult.success ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Connection Successful!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-rose-400" />
                      <span>Connection Test Failed</span>
                    </>
                  )}
                </div>
                <div>{testResult.message || (testResult.success ? `Connected in ${testResult.latencyMs}ms. Found ${testResult.carparkCount} carparks.` : '')}</div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-end gap-2 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-lg shadow-emerald-950/50"
          >
            Save & Apply
          </button>
        </div>
      </div>
    </div>
  );
};
