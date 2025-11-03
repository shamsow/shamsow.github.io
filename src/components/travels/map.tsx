'use client';

import { ComposableMap, Geographies, Geography, Marker, Annotation } from 'react-simple-maps';
import * as topojson from 'topojson-client';
import worldData from 'visionscarto-world-atlas/world/110m.json';
import { Tooltip } from 'react-tooltip';

// Types
interface VisitData {
  name: string;
  visits: number[];
}

interface AnnotationData {
  coordinates: [number, number];
  text: string;
  textOffset: [number, number];
}

interface AnnotatedMapProps {
  currentLat?: number;
  currentLon?: number;
  visited: Record<string, VisitData>;
  currentCountry: string;
}

// Special locations
const BIRTHPLACE = 'BGD';  // Bangladesh

// Color scale
const colorPallete = {
  "default": "#ffffff",
  "visited": "#303030",
  "living": "#544ea9",
  "born": "#006747",
  "borderStroke": "#000000",
}
const getVisitColor = (visitCount: number, countryCode: string, currentCountry: string): string => {
  if (countryCode === BIRTHPLACE) return colorPallete.born;
  if (countryCode === currentCountry) return colorPallete.living;
  return colorPallete.visited;
};

// Structure: { countryCode: { name: string, visits: number[] } }
const visited: Record<string, VisitData> = {
  'BGD': { name: 'Bangladesh', visits: [2000] },
  'JPN': { name: 'Japan', visits: [2025] },
  'IND': { name: 'India', visits: [2008, 2010, 2012, 2014, 2018, 2020, 2022] },
  'MYS': { name: 'Malaysia', visits: [2012, 2020] },
  'SGP': { name: 'Singapore', visits: [2012] },
  'SAU': { name: 'Saudi Arabia', visits: [2016] },
  'LKA': { name: 'Sri Lanka', visits: [2014, 2015] },
  'MDV': { name: 'Maldives', visits: [2015] },
  'NPL': { name: 'Nepal', visits: [2010] },
  'KOR': { name: 'South Korea', visits: [2022] },
  'THA': { name: 'Thailand', visits: [2013, 2016] }
};


// TODO: Make this into an animation that gradually adds the countries and zooms the map out from the "born" location
// Show that my world is getting bigger as I travel

// Convert TopoJSON to GeoJSON
const countries = topojson.feature(worldData as any, worldData.objects.countries as any);

export const AnnotatedMap: React.FC<AnnotatedMapProps> = ({ currentLat, currentLon, visited, currentCountry }) => {
  // Coordinates for annotations
  const ANNOTATIONS: Record<string, AnnotationData> = {
    [currentCountry]: {
      coordinates: [127.7669, 35.9078],  // South Korea coordinates
      text: "Living",
      textOffset: [35, -30]
    },
    [BIRTHPLACE]: {
      coordinates: [90.3563, 23.6850],  // Bangladesh coordinates
      text: "Born",
      textOffset: [0, 40]
    }
  };

  return (
    <div className="border-2 border-gray-100 rounded-lg bg-white p-2">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 300, center: [90, 25] }}
        style={{ width: "100%", height: "auto", background: "transparent" }}
      > 
        <Geographies geography={countries}>
          {({ geographies }) =>
            geographies.map(geo => {
              const countryData = visited[geo.properties.a3];
              const isVisited = !!countryData;
              const visitCount = countryData?.visits.length || 0;
              const color = isVisited ? getVisitColor(visitCount, geo.properties.a3, currentCountry) : colorPallete.default;
              const tooltipContent = isVisited 
                ? `${countryData.name}`
                : geo.properties.name;
              
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  data-tooltip-id={isVisited ? "country-tooltip" : undefined}
                  data-tooltip-content={isVisited ? tooltipContent : undefined}
                  style={{
                    default: {
                      fill: color,
                      stroke: colorPallete.borderStroke,
                      strokeWidth: 1,
                      outline: "none",
                      transition: "all 250ms",
                      // filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.1))"
                    },
                    hover: {
                      fill: isVisited ? getVisitColor(visitCount, geo.properties.a3, currentCountry) : color,
                      stroke: colorPallete.borderStroke,
                      strokeWidth: 1,
                      outline: "none",
                      cursor: isVisited ? "pointer" : "default",
                      transition: "all 250ms",
                      filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.15))"
                    },
                    pressed: {
                      fill: isVisited ? getVisitColor(visitCount, geo.properties.a3, currentCountry) : color,
                      stroke: colorPallete.borderStroke,
                      strokeWidth: 1,
                      outline: "none",
                      transition: "all 250ms",
                      filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.1))"
                    }
                  }}
                />
              );
            })
          }
        </Geographies>

        {/* Current location annotation */}
        <Annotation
          subject={ANNOTATIONS[currentCountry].coordinates}
          dx={ANNOTATIONS[currentCountry].textOffset[0]}
          dy={ANNOTATIONS[currentCountry].textOffset[1]}
          connectorProps={{
            stroke: colorPallete.living,
            strokeWidth: 2,
            strokeLinecap: "round",
            path: "M 0,0 C 0,-20 0,-20 0,-40"
          }}
        >
          <text
            x={0}
            y={0}
            textAnchor="middle"
            alignmentBaseline="middle"
            style={{
              fontFamily: "system-ui",
              fill: colorPallete.living,
              fontSize: "14px",
              fontWeight: "bold",
              stroke: "#fff",
              strokeWidth: "2px",
              paintOrder: "stroke"
            }}
          >
            {ANNOTATIONS[currentCountry].text}
          </text>
        </Annotation>

        {/* Birthplace annotation */}
        <Annotation
          subject={ANNOTATIONS[BIRTHPLACE].coordinates}
          dx={ANNOTATIONS[BIRTHPLACE].textOffset[0]}
          dy={ANNOTATIONS[BIRTHPLACE].textOffset[1]}
          connectorProps={{
            stroke: colorPallete.born,
            strokeWidth: 2,
            strokeLinecap: "round",
            path: "M 0,0 C 0,20 0,20 0,40"
          }}
        >
          <text
            x={0}
            y={0}
            textAnchor="middle"
            alignmentBaseline="middle"
            style={{
              fontFamily: "system-ui",
              fill: colorPallete.born,
              fontSize: "14px",
              fontWeight: "bold",
              stroke: "#fff",
              strokeWidth: "2px",
              paintOrder: "stroke"
            }}
          >
            {ANNOTATIONS[BIRTHPLACE].text}
          </text>
        </Annotation>

        {currentLat != null && currentLon != null && (
          <Marker coordinates={[currentLon, currentLat]}>
            <circle r={5} fill="#64748b" />
          </Marker>
        )}
      </ComposableMap>
      <Tooltip 
        id="country-tooltip" 
        style={{
          backgroundColor: "#fff",
          color: "#1e293b",
          padding: "8px 12px",
          borderRadius: "8px",
          fontSize: "14px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e2e8f0"
        }}
      />
    </div>
  );
}
