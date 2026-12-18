/** Splits a sentence into words for the word-by-word light-up ([data-words] in lib/motion.js). */
export const words = (t) => t.split(' ').map((w, i) => <span key={i} className="w">{w} </span>)
