'use client';
import { motion } from 'framer-motion';

export function StatusCard({ status, region, latency }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-slate-900 rounded-lg border border-slate-700 my-2 text-sm font-mono"
        >
            <div className="flex justify-between items-center mb-2">
                <span className="text-slate-400">SOVEREIGN CLOUD</span>
                <span className="text-green-400">● {status}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
                <div>Region: <span className="text-white">{region}</span></div>
                <div>Latency: <span className="text-white">{latency}</span></div>
            </div>
        </motion.div>
    );
}
