import { Circle, Popup } from 'react-leaflet';
import { getRiskFromCount } from '../../utils/riskAnalysis';

export default function HeatmapCircles({ zones }) {
  return (
    <>
      {zones.map((zone) => {
        const risk = getRiskFromCount(zone.reports);
        const radius = 180 + zone.reports * 25;

        return (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            radius={radius}
            pathOptions={{
              color: risk.color,
              fillColor: risk.color,
              fillOpacity: 0.35,
              weight: 2,
            }}
          >
            <Popup>
              <div className="min-w-[140px] text-sm">
                <strong className="text-slate-900">{zone.name}</strong>
                <p className="mt-1 text-slate-700">
                  Reports: <b>{zone.reports}</b>
                </p>
                <p className="mt-0.5">
                  Risk:{' '}
                  <span style={{ color: risk.color, fontWeight: 700 }}>
                    {risk.level}
                  </span>
                </p>
              </div>
            </Popup>
          </Circle>
        );
      })}
    </>
  );
}
