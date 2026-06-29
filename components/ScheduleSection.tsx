"use client";

import { motion } from "framer-motion";
import { schedule } from "@/lib/siteData";

export default function ScheduleSection() {
  return (
    <section id="cronograma" className="schedule-section">
      <div className="schedule-inner">
        {/* Header */}
        <div className="schedule-header">
          <motion.h2
            className="schedule-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Cronograma
          </motion.h2>

          <motion.span
            className="schedule-year"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            2025
          </motion.span>

          <motion.p
            className="schedule-description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            El cronograma organiza cada momento de la conferencia: charlas,
            paneles y talleres pensados para inspirar, aprender y conectar. Una
            guía clara para aprovechar al máximo cada instancia del encuentro.
          </motion.p>
        </div>

        {/* Days */}
        {schedule.map((day, dayIndex) => (
          <motion.div
            key={day.date}
            className="schedule-day"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: dayIndex * 0.05 }}
          >
            <div className="schedule-date">{day.date}</div>
            <div className="schedule-separator" />

            {day.events.map((event, eventIndex) => (
              <motion.div
                key={`${day.date}-${eventIndex}`}
                className="schedule-event"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + eventIndex * 0.04 }}
              >
                <span className="schedule-event-name">{event.name}</span>
                <span className="schedule-event-time">{event.time}</span>
                <span className="schedule-event-speaker">{event.speaker}</span>
                <span className="schedule-event-venue">{event.venue}</span>
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
