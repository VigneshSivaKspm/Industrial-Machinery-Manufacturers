import React, { useState } from 'react';
import { Activity, Cpu, Gauge, ShieldCheck, Layers } from 'lucide-react';

const SIMULATED_STATIONS = [
  {
    id: 'st-01',
    code: 'ST-01',
    name: 'Infeed Indexing',
    state: 'Example Status: Ready',
    cycleMode: 'Illustrative Sequence',
    load: 'Sample Data',
  },
  {
    id: 'st-02',
    code: 'ST-02',
    name: 'Fixture Clamping',
    state: 'Example Status: Standby',
    cycleMode: 'Illustrative Sequence',
    load: 'Sample Data',
  },
  {
    id: 'st-03',
    code: 'ST-03',
    name: 'Automated Pressing',
    state: 'Example Status: Visual Sim',
    cycleMode: 'Illustrative Sequence',
    load: 'Sample Data',
  },
  {
    id: 'st-04',
    code: 'ST-04',
    name: 'Sensor Verification',
    state: 'Example Status: Check',
    cycleMode: 'Illustrative Sequence',
    load: 'Sample Data',
  },
];

export default function AutomationPreview() {
  const [selectedStation, setSelectedStation] = useState(SIMULATED_STATIONS[0]);

  return (
    <div className="rounded-[8px] border border-[#343E48] bg-[#090D11] overflow-hidden shadow-2xl">
      {/* Static Disclaimer Header */}
      <div className="bg-[#1C232B] px-4 sm:px-6 py-3 border-b border-[#343E48] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#E9B949] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono-spec text-[11px] md:text-[12px] uppercase tracking-[0.12em] text-[#E9B949] font-semibold">
            Static automation interface demonstration — not connected to industrial equipment.
          </span>
        </div>
        <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
          HMI Concept Preview
        </span>
      </div>

      {/* Main HMI Visual Canvas */}
      <div className="p-5 sm:p-7 space-y-6 blueprint-grid-dark">
        {/* Top Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-[6px] bg-[#101418] border border-[#343E48]">
            <div className="flex items-center justify-between text-[#B8C2CC] text-[12px] font-mono-spec mb-2">
              <span>Machine Status</span>
              <Activity className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-[18px] text-[#FFFFFF]">
              Demonstration
            </p>
            <p className="font-mono-spec text-[11px] text-[#B8C2CC]/75 mt-1">
              Visual layout only
            </p>
          </div>

          <div className="p-4 rounded-[6px] bg-[#101418] border border-[#343E48]">
            <div className="flex items-center justify-between text-[#B8C2CC] text-[12px] font-mono-spec mb-2">
              <span>Production Cycle</span>
              <Cpu className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-[18px] text-[#FFFFFF]">
              Illustrative
            </p>
            <p className="font-mono-spec text-[11px] text-[#B8C2CC]/75 mt-1">
              No live PLC link
            </p>
          </div>

          <div className="p-4 rounded-[6px] bg-[#101418] border border-[#343E48]">
            <div className="flex items-center justify-between text-[#B8C2CC] text-[12px] font-mono-spec mb-2">
              <span>Equipment Utilisation</span>
              <Gauge className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-[18px] text-[#FFFFFF]">
              Sample Data
            </p>
            <p className="font-mono-spec text-[11px] text-[#B8C2CC]/75 mt-1">
              Fictional placeholder
            </p>
          </div>

          <div className="p-4 rounded-[6px] bg-[#101418] border border-[#343E48]">
            <div className="flex items-center justify-between text-[#B8C2CC] text-[12px] font-mono-spec mb-2">
              <span>Maintenance Indicator</span>
              <ShieldCheck className="w-4 h-4 text-[#E9B949]" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-[18px] text-[#FFFFFF]">
              Example Status
            </p>
            <p className="font-mono-spec text-[11px] text-[#B8C2CC]/75 mt-1">
              Schedule illustration
            </p>
          </div>
        </div>

        {/* Process Stages Visual Simulation */}
        <div className="p-5 rounded-[6px] bg-[#101418] border border-[#343E48]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.12em] text-[#FFFFFF]">
                Process Stages — Visual Simulation (Select Stage to Inspect Concept)
              </h3>
            </div>
            <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
              Non-Operational Preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SIMULATED_STATIONS.map((st) => {
              const active = selectedStation.id === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStation(st)}
                  className={`text-left p-4 rounded-[5px] border transition-colors cursor-pointer min-h-[44px] ${
                    active
                      ? 'bg-[#1C232B] border-[#FF6B24] text-[#FFFFFF]'
                      : 'bg-[#090D11] border-[#343E48] text-[#B8C2CC] hover:border-[#B8C2CC]/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono-spec text-[11px] text-[#FF6B24] font-semibold">
                      {st.code}
                    </span>
                    <span className="font-mono-spec text-[10px] px-1.5 py-0.5 rounded-[3px] bg-[#1C232B] border border-[#343E48] text-[#B8C2CC]">
                      SIM
                    </span>
                  </div>
                  <p className="font-display font-semibold text-[14px] text-[#FFFFFF]">
                    {st.name}
                  </p>
                  <p className="font-mono-spec text-[11px] text-[#B8C2CC]/85 mt-1">
                    {st.state}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#343E48]/70 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[13px] font-mono-spec text-[#B8C2CC]">
            <div>
              <span className="text-[#FF6B24]">{selectedStation.code}:</span>{' '}
              <span className="text-[#FFFFFF]">{selectedStation.name}</span> —{' '}
              {selectedStation.cycleMode} ({selectedStation.load})
            </div>
            <div className="text-[11px] text-[#B8C2CC]/80">
              Purely visual UI preview — no equipment control or live telemetry
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
