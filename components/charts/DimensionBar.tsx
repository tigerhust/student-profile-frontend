// /components/DimensionBar.tsx

import React from 'react';
// 假设您使用 shadcn/ui 的 Label 组件
// 如果您没有这个组件，可以替换为普通的 div/span
// import { Label } from "@/components/ui/label"; 

interface DimensionBarProps {
    label: string;
    value: number;
    colorA: string;
    inverse: string;
    inverseValue: number;
    colorB: string;
}

/**
 * MBTI 维度对比条形图组件。
 * 接收两个相对的维度分数 (如 E/I) 并将其渲染成一个双向进度条。
 */
export const DimensionBar: React.FC<DimensionBarProps> = ({ 
    label, 
    value, 
    colorA, 
    inverse, 
    inverseValue, 
    colorB 
}) => {

    // 确保 value 和 inverseValue 都是有效数字 (0-100)
    const valA = Math.max(0, Math.min(100, Math.round(value)));
    const valB = Math.max(0, Math.min(100, Math.round(inverseValue)));

    return (
        <div className="flex items-center gap-4 py-2 border-b border-gray-100 last:border-b-0">
            
            {/* 左侧标签 (主维度) */}
            <span className="w-20 text-sm font-semibold text-right text-gray-700">
                {label} ({valA}%)
            </span>
            
            {/* 中间双向进度条容器 */}
            <div className="flex-1 h-7 bg-gray-100 rounded-full overflow-hidden flex shadow-inner">
                
                {/* 维度 A (左侧) */}
                <div
                    className={`flex items-center justify-end pr-2 text-white text-xs font-bold transition-all duration-500 ${colorA}`}
                    style={{ width: `${valA}%` }}
                >
                    {/* 空间足够大才显示百分比 */}
                    {valA > 15 && `${valA}%`} 
                </div>

                {/* 维度 B (右侧) */}
                <div
                    className={`flex items-center justify-start pl-2 text-white text-xs font-bold transition-all duration-500 ${colorB}`}
                    style={{ width: `${valB}%` }}
                >
                    {/* 空间足够大才显示百分比 */}
                    {valB > 15 && `${valB}%`}
                </div>
            </div>
            
            {/* 右侧标签 (对立维度) */}
            <span className="w-20 text-sm font-semibold text-gray-700">
                {inverse} ({valB}%)
            </span>
        </div>
    );
};