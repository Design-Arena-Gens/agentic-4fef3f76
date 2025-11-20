"use client";

import { motion } from 'framer-motion';
import { Activity, Thermometer, Zap, Gauge, Signal, Navigation } from 'lucide-react';
import { useState, useEffect } from 'react';

interface TelemetryDataProps {
  missionTime: number;
}

export default function TelemetryData({ missionTime }: TelemetryDataProps) {
  const [telemetry, setTelemetry] = useState({
    altitude: 0,
    velocity: 0,
    temperature: 0,
    power: 0,
    signalStrength: 0,
    orientation: { x: 0, y: 0, z: 0 },
  });

  useEffect(() => {
    const updateTelemetry = () => {
      const baseAltitude = Math.min(420 + missionTime * 0.8, 550);
      const baseVelocity = Math.min(7500 + missionTime * 2, 7800);

      setTelemetry({
        altitude: baseAltitude + Math.random() * 5 - 2.5,
        velocity: baseVelocity + Math.random() * 10 - 5,
        temperature: 22 + Math.random() * 2 - 1,
        power: 95 + Math.random() * 5,
        signalStrength: 85 + Math.random() * 15,
        orientation: {
          x: Math.random() * 2 - 1,
          y: Math.random() * 2 - 1,
          z: Math.random() * 2 - 1,
        },
      });
    };

    updateTelemetry();
    const interval = setInterval(updateTelemetry, 1000);
    return () => clearInterval(interval);
  }, [missionTime]);

  const dataPoints = [
    {
      label: 'Altitude',
      value: telemetry.altitude.toFixed(2),
      unit: 'km',
      icon: Activity,
      color: 'cyan',
    },
    {
      label: 'Velocity',
      value: telemetry.velocity.toFixed(1),
      unit: 'm/s',
      icon: Gauge,
      color: 'orange',
    },
    {
      label: 'Temperature',
      value: telemetry.temperature.toFixed(1),
      unit: '°C',
      icon: Thermometer,
      color: 'cyan',
    },
    {
      label: 'Power',
      value: telemetry.power.toFixed(1),
      unit: '%',
      icon: Zap,
      color: 'orange',
    },
    {
      label: 'Signal',
      value: telemetry.signalStrength.toFixed(0),
      unit: '%',
      icon: Signal,
      color: 'cyan',
    },
  ];

  return (
    <div className="bg-glass rounded-xl p-6 border-glow-cyan">
      <h2 className="text-2xl font-bold mb-6 text-cyan-electric flex items-center gap-2">
        <Activity className="w-6 h-6" />
        Live Telemetry
      </h2>

      <div className="space-y-4">
        {dataPoints.map((point, index) => {
          const Icon = point.icon;
          return (
            <motion.div
              key={point.label}
              className="bg-navy-light/50 rounded-lg p-4 border border-cyan-electric/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon
                    className={`w-5 h-5 ${
                      point.color === 'cyan' ? 'text-cyan-electric' : 'text-orange-bright'
                    }`}
                  />
                  <span className="text-sm text-cyan-electric/70">{point.label}</span>
                </div>
                <motion.span
                  key={point.value}
                  className={`text-2xl font-bold font-mono ${
                    point.color === 'cyan' ? 'text-cyan-electric' : 'text-orange-bright'
                  }`}
                  initial={{ scale: 1.2, color: '#00F0FF' }}
                  animate={{ scale: 1, color: point.color === 'cyan' ? '#00D9FF' : '#FF6B35' }}
                  transition={{ duration: 0.3 }}
                >
                  {point.value}
                  <span className="text-sm ml-1 text-cyan-electric/50">{point.unit}</span>
                </motion.span>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-cyan-electric/20 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    point.color === 'cyan' ? 'bg-cyan-electric' : 'bg-orange-bright'
                  }`}
                  initial={{ width: '0%' }}
                  animate={{
                    width:
                      point.label === 'Power' || point.label === 'Signal'
                        ? `${parseFloat(point.value)}%`
                        : `${Math.min((parseFloat(point.value) /
                            (point.label === 'Altitude' ? 550 :
                             point.label === 'Velocity' ? 7800 :
                             point.label === 'Temperature' ? 30 : 100)) * 100, 100)}%`,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Orientation data */}
      <motion.div
        className="mt-4 bg-navy-light/50 rounded-lg p-4 border border-cyan-electric/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Navigation className="w-5 h-5 text-cyan-electric" />
          <span className="text-sm text-cyan-electric/70">Orientation</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {['X', 'Y', 'Z'].map((axis, index) => (
            <div key={axis} className="text-center">
              <div className="text-xs text-cyan-electric/50 mb-1">{axis}</div>
              <motion.div
                key={telemetry.orientation[axis.toLowerCase() as 'x' | 'y' | 'z']}
                className="text-lg font-mono font-bold text-cyan-electric"
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {telemetry.orientation[axis.toLowerCase() as 'x' | 'y' | 'z'].toFixed(3)}°
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
