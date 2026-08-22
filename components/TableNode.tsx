import React, { memo } from "react";
import { Handle, Position } from "reactflow";

export interface Field {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
}

interface TableNodeData {
  label: string;
  fields: Field[];
}

function TableNode({ data }: { data: TableNodeData }) {
  return (
    <div className="bg-white border-2 border-slate-700 rounded-lg shadow-lg min-w-[220px] overflow-hidden text-sm font-sans">
      {/* Target connection point on top */}
      <Handle type="target" position={Position.Top} className="!bg-blue-500 w-3 h-3" />

      {/* Header / Collection Name */}
      <div className="bg-slate-800 text-white font-semibold px-4 py-2 flex items-center justify-between">
        <span>{data.label}</span>
        <span className="text-xs text-slate-300 font-mono">collection</span>
      </div>

      {/* Field List */}
      <div className="p-3 divide-y divide-slate-100 bg-slate-50">
        {data.fields && data.fields.length > 0 ? (
          data.fields.map((field, idx) => (
            <div key={idx} className="py-1.5 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-1.5">
                {field.isPrimary && (
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    PK
                  </span>
                )}
                {field.isForeign && (
                  <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    FK
                  </span>
                )}
                <span className="text-slate-800 font-medium">{field.name}</span>
              </div>
              <span className="text-slate-400">{field.type}</span>
            </div>
          ))
        ) : (
          <div className="text-slate-400 text-xs italic py-1">No attributes defined</div>
        )}
      </div>

      {/* Source connection point at bottom */}
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500 w-3 h-3" />
    </div>
  );
}

export default memo(TableNode);