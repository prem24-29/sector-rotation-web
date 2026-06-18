import { motion } from 'framer-motion'

export default function MetricCard({
  label,
  value,
  sub,
  icon,
  color = '#3b82f6',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass rounded-2xl p-6 flex flex-col gap-3 card-hover"
      style={{ borderColor: `${color}20` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-sm font-medium">{label}</span>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${color}15` }}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold" style={{ color }}>
          {value}
        </span>
      </div>
      {sub && (
        <p className="text-slate-500 text-xs">{sub}</p>
      )}
    </motion.div>
  )
}