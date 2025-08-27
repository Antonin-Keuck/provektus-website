'use client';

import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Container from '@/components/ui/Container';
import { metrics } from '@/data/metrics';

const Metrics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [counts, setCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    if (isInView) {
      metrics.forEach(metric => {
        const target = parseFloat(metric.value.replace(/[^0-9.]/g, ''));
        const duration = 2000; // 2 seconds
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounts(prev => ({
            ...prev,
            [metric.id]: Math.floor(current),
          }));
        }, duration / steps);

        return () => clearInterval(timer);
      });
    }
  }, [isInView]);

  return (
    <section className="py-20 bg-primary-500 text-white">
      <Container>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Nos résultats parlent d'eux-mêmes
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Des chiffres qui démontrent notre expertise et l'impact de nos
            solutions sur la performance de nos clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-4">
                <div className="text-3xl md:text-4xl font-heading font-bold mb-2">
                  {metric.prefix || ''}
                  {counts[metric.id] || 0}
                  {metric.suffix || ''}
                </div>
                <div className="text-primary-100 text-sm md:text-base font-medium">
                  {metric.label}
                </div>
              </div>
              {metric.description && (
                <p className="text-primary-200 text-xs md:text-sm leading-relaxed">
                  {metric.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Metrics;
