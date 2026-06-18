import { motion } from 'framer-motion'

export default function SectionTitle({ tag, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center gap-3 mb-12"
    >
      {tag && (
        <span className="text-xs font-semibold tracking-widest uppercase
                         text-blue-400 border border-blue-500/30
                         bg-blue-500/10 px-3 py-1 rounded-full">
          {tag}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}