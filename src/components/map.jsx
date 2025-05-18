'use client';

import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import worldData from 'world-atlas/countries-110m.json';

const visited = new Set(['USA','FRA','JPN']);  // your ISO A3 codes

export default function AnnotatedMap({ currentLat, currentLon }) {
  return (
		<div className="border-2 border-gray-200 rounded-lg p-6">

    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ scale: 150 }}
      style={{ width: "100%", height: "auto", background: "#fff" }}
    >
      <Geographies geography={worldData}>
        {({ geographies }) =>
          geographies.map(geo => {
            const isVisited = visited.has(geo.properties.ISO_A3);
            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                style={{
                  default: {
                    fill: isVisited ? "#FFD54F" : "#FFF",
                    stroke: "#000",
                    strokeWidth: 1.5,
                    outline: "none"
                  },
                  hover: {
                    fill: isVisited ? "#FFB300" : "#EEE",
                    stroke: "#000",
                    strokeWidth: 1.5,
                    outline: "none"
                  },
                  pressed: {
                    fill: isVisited ? "#FFC107" : "#DDD",
                    stroke: "#000",
                    strokeWidth: 1.5,
                    outline: "none"
                  }
                }}
              />
            );
          })
        }
      </Geographies>

      {currentLat != null && currentLon != null && (
        <Marker coordinates={[currentLon, currentLat]}>
          <circle r={5} fill="#000" />
        </Marker>
      )}
    </ComposableMap>
		</div>
  );
}
