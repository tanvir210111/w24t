"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import { Globe2, Search, ArrowRight, ZoomIn, ZoomOut, RotateCcw, MapPin } from "lucide-react";
import { CONTINENTS, COUNTRIES, getCountryByIso } from "@/data/countries";
import { getArticlesByCountry, formatRelativeTime } from "@/services/newsService";
import { Continent, CountryInfo } from "@/types/news";

interface GeoFeature {
  type: string;
  id?: string | number;
  properties?: { name?: string };
  geometry: {
    type: string;
    coordinates: number[][][] | number[][][][];
  };
}

// Convert lon/lat to canvas X/Y on a 2048x1024 equirectangular map
function lonLatToXY(lon: number, lat: number, width: number, height: number): [number, number] {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return [x, y];
}

// Convert lat/lng to 3D sphere vector (Three.js SphereGeometry UV alignment)
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Point-in-ring ray-casting for country hit-testing
function pointInRing(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function findCountryAtLonLat(lon: number, lat: number, features: GeoFeature[]): GeoFeature | null {
  for (const f of features) {
    if (!f.geometry) continue;
    if (f.geometry.type === "Polygon") {
      const rings = f.geometry.coordinates as number[][][];
      if (rings[0] && pointInRing(lon, lat, rings[0])) return f;
    } else if (f.geometry.type === "MultiPolygon") {
      const polys = f.geometry.coordinates as number[][][][];
      for (const poly of polys) {
        if (poly[0] && pointInRing(lon, lat, poly[0])) return f;
      }
    }
  }
  return null;
}

// Compute centroid and approximate span of the largest ring in a country feature
function getFeatureLabelAnchor(f: GeoFeature): { lon: number; lat: number; span: number } | null {
  if (!f.geometry) return null;
  let bestRing: number[][] | null = null;
  let bestSpan = -1;

  const inspectRing = (ring: number[][]) => {
    if (!ring || ring.length < 3) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [lon, lat] of ring) {
      if (lon < minX) minX = lon;
      if (lon > maxX) maxX = lon;
      if (lat < minY) minY = lat;
      if (lat > maxY) maxY = lat;
    }
    const span = (maxX - minX) * (maxY - minY);
    if (span > bestSpan) {
      bestSpan = span;
      bestRing = ring;
    }
  };

  if (f.geometry.type === "Polygon") {
    const rings = f.geometry.coordinates as number[][][];
    if (rings[0]) inspectRing(rings[0]);
  } else if (f.geometry.type === "MultiPolygon") {
    const polys = f.geometry.coordinates as number[][][][];
    for (const poly of polys) {
      if (poly[0]) inspectRing(poly[0]);
    }
  }

  if (!bestRing) return null;
  const ringArr = bestRing as number[][];
  let sumLon = 0;
  let sumLat = 0;
  for (const [lon, lat] of ringArr) {
    sumLon += lon;
    sumLat += lat;
  }
  return {
    lon: sumLon / ringArr.length,
    lat: sumLat / ringArr.length,
    span: bestSpan,
  };
}

// Build clean colored Earth texture (blue oceans, natural green land, country borders & names, no extra grid lines)
function buildColoredEarthCanvas(
  features: GeoFeature[],
  highlightedId: string | null
): HTMLCanvasElement {
  const width = 4096;
  const height = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // 1. Clean blue ocean (no extra latitude/longitude lines)
  ctx.fillStyle = "#165c96";
  ctx.fillRect(0, 0, width, height);

  const drawRings = (rings: number[][][], offsetX = 0): { minX: number; maxX: number } => {
    let minX = Infinity;
    let maxX = -Infinity;
    ctx.beginPath();
    for (const ring of rings) {
      let prevLon = ring[0]?.[0] ?? 0;
      ring.forEach(([rawLon, lat], idx) => {
        let lon = rawLon;
        if (idx > 0) {
          while (lon - prevLon > 180) lon -= 360;
          while (lon - prevLon < -180) lon += 360;
        }
        prevLon = lon;
        const [bx, y] = lonLatToXY(lon, lat, width, height);
        const x = bx + offsetX;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
    }
    return { minX, maxX };
  };

  // 2. Draw landmasses in uniform natural green + uniform clean borders
  for (const f of features) {
    if (!f.geometry) continue;

    const renderPoly = (rings: number[][][]) => {
      const paint = (offsetX: number) => {
        const bounds = drawRings(rings, offsetX);
        ctx.fillStyle = "#367c44";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        return bounds;
      };
      const b = paint(0);
      if (b.maxX > width) paint(-width);
      if (b.minX < 0) paint(width);
    };

    if (f.geometry.type === "Polygon") {
      renderPoly(f.geometry.coordinates as number[][][]);
    } else if (f.geometry.type === "MultiPolygon") {
      const polys = f.geometry.coordinates as number[][][][];
      for (const poly of polys) {
        renderPoly(poly);
      }
    }
  }

  // 3. Draw every country's name directly on its landmass
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const f of features) {
    const name = f.properties?.name;
    if (!name) continue;
    const anchor = getFeatureLabelAnchor(f);
    if (!anchor) continue;

    const [cx, cy] = lonLatToXY(anchor.lon, anchor.lat, width, height);
    const fontSize =
      anchor.span > 400
        ? 26
        : anchor.span > 80
        ? 20
        : anchor.span > 15
        ? 15
        : 11;

    ctx.font = `700 ${fontSize}px Inter, Arial, sans-serif`;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(8, 28, 18, 0.85)";
    ctx.strokeText(name, cx, cy);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(name, cx, cy);
  }

  return canvas;
}

export default function WorldGlobeExplorer() {
  const router = useRouter();
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedContinent, setSelectedContinent] = useState<Continent | "All">("All");
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(COUNTRIES[0]); // Default: Bangladesh
  const [countrySearch, setCountrySearch] = useState("");
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [highlightedIso, setHighlightedIso] = useState<string | null>(COUNTRIES[0].isoNumeric);

  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);
  const zoomRef = useRef<number>(2.85);
  const textureUpdateRef = useRef<((iso: string | null) => void) | null>(null);

  const geoFeatures = useMemo(() => {
    const topo = worldAtlas as unknown as Parameters<typeof feature>[0];
    const obj = (worldAtlas as unknown as { objects: { countries: Parameters<typeof feature>[1] } }).objects.countries;
    const fc = feature(topo, obj) as unknown as { features: GeoFeature[] };
    return fc.features || [];
  }, []);

  const filteredCountries = useMemo(() => {
    return COUNTRIES.filter((c) => {
      const matchesContinent = selectedContinent === "All" || c.continent === selectedContinent;
      const matchesSearch =
        !countrySearch.trim() ||
        c.name.toLowerCase().includes(countrySearch.toLowerCase());
      return matchesContinent && matchesSearch;
    });
  }, [selectedContinent, countrySearch]);

  const countryArticles = useMemo(() => {
    return getArticlesByCountry(selectedCountry.slug);
  }, [selectedCountry]);

  // Focus globe on specific lat/lng
  const focusGlobeOn = (lat: number, lng: number, iso: string | null) => {
    const rotY = -((lng + 90) * Math.PI) / 180;
    const rotX = (lat * Math.PI) / 180;
    targetRotationRef.current = { x: rotX, y: rotY };
    setHighlightedIso(iso);
    textureUpdateRef.current?.(iso);
  };

  const handleSelectCountry = (c: CountryInfo) => {
    setSelectedCountry(c);
    focusGlobeOn(c.lat, c.lng, c.isoNumeric);
  };

  const handleSelectContinent = (cont: Continent | "All") => {
    setSelectedContinent(cont);
    if (cont !== "All") {
      const found = CONTINENTS.find((c) => c.name === cont);
      if (found) focusGlobeOn(found.lat, found.lng, null);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = zoomRef.current;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting for realistic 3D depth
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const earthCanvas = buildColoredEarthCanvas(geoFeatures, highlightedIso);
    const earthTexture = new THREE.CanvasTexture(earthCanvas);
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    earthTexture.anisotropy = 8;

    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);
    const sphereMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      specular: new THREE.Color("#224466"),
      shininess: 14,
    });
    const earthMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(earthMesh);

    // Subtle atmosphere halo
    const atmosGeo = new THREE.SphereGeometry(1.03, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Initial rotation facing Bangladesh / Asia
    globeGroup.rotation.y = -((selectedCountry.lng + 90) * Math.PI) / 180;
    globeGroup.rotation.x = (selectedCountry.lat * Math.PI) / 180;

    textureUpdateRef.current = (iso: string | null) => {
      const updated = buildColoredEarthCanvas(geoFeatures, iso);
      earthTexture.image = updated;
      earthTexture.needsUpdate = true;
    };

    // Mouse drag & click state
    let isDragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getLonLatFromEvent = (e: MouseEvent): { lon: number; lat: number } | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(earthMesh);
      if (!hits.length) return null;

      // Convert hit point into globe local coordinates
      const localPt = globeGroup.worldToLocal(hits[0].point.clone()).normalize();
      const lat = 90 - Math.acos(THREE.MathUtils.clamp(localPt.y, -1, 1)) * (180 / Math.PI);
      const lon = Math.atan2(localPt.z, -localPt.x) * (180 / Math.PI) - 180;
      const normalizedLon = ((lon + 540) % 360) - 180;
      return { lon: normalizedLon, lat };
    };

    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotationRef.current = null;
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        globeGroup.rotation.y += dx * 0.006;
        globeGroup.rotation.x = THREE.MathUtils.clamp(
          globeGroup.rotation.x + dy * 0.006,
          -1.2,
          1.2
        );
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      const coords = getLonLatFromEvent(e);
      if (coords) {
        const match = findCountryAtLonLat(coords.lon, coords.lat, geoFeatures);
        if (match?.properties?.name) {
          setHoveredName(match.properties.name);
          renderer.domElement.style.cursor = "pointer";
          return;
        }
      }
      setHoveredName(null);
      renderer.domElement.style.cursor = "grab";
    };

    const onPointerUp = (e: MouseEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDistance < 6) {
        const coords = getLonLatFromEvent(e);
        if (coords) {
          const match = findCountryAtLonLat(coords.lon, coords.lat, geoFeatures);
          if (match) {
            const byIso = match.id ? getCountryByIso(String(match.id)) : undefined;
            if (byIso) {
              router.push(`/country/${byIso.slug}`);
            } else if (match.properties?.name) {
              const slug = match.properties.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              router.push(`/country/${slug}`);
            }
          }
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;

      if (targetRotationRef.current) {
        globeGroup.rotation.x += (targetRotationRef.current.x - globeGroup.rotation.x) * 0.08;
        globeGroup.rotation.y += (targetRotationRef.current.y - globeGroup.rotation.y) * 0.08;
        if (
          Math.abs(targetRotationRef.current.x - globeGroup.rotation.x) < 0.005 &&
          Math.abs(targetRotationRef.current.y - globeGroup.rotation.y) < 0.005
        ) {
          targetRotationRef.current = null;
        }
      } else if (!isDragging) {
        globeGroup.rotation.y += 0.0012;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geoFeatures]);

  return (
    <section
      id="explore-world"
      className="my-12 border-y-2 border-[var(--foreground)] bg-[var(--surface)] py-10"
    >
      <div className="max-w-[1320px] mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[var(--muted)]">
              <Globe2 className="w-4 h-4 text-[var(--foreground)]" />
              <span>Interactive Global Desk</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold mt-1">
              Explore World News by 3D Globe & Country
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              Drag to spin the colored Earth globe and click any country to open its dedicated news desk, or choose a continent & country below.
            </p>
          </div>

          {/* Continent Quick Filter */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectContinent("All")}
              className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                selectedContinent === "All"
                  ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                  : "bg-[var(--background)] border-[var(--border-color)] hover:border-[var(--foreground)]"
              }`}
            >
              All
            </button>
            {CONTINENTS.map((cont) => (
              <button
                key={cont.name}
                type="button"
                onClick={() => handleSelectContinent(cont.name)}
                className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                  selectedContinent === cont.name
                    ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                    : "bg-[var(--background)] border-[var(--border-color)] hover:border-[var(--foreground)]"
                }`}
              >
                {cont.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main Globe + Country News Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
          {/* Left: 3D Colored Globe */}
          <div className="lg:col-span-6 relative bg-[#071526] border border-[var(--foreground)] overflow-hidden">
            <div ref={mountRef} className="w-full h-[300px] sm:h-[380px] lg:h-[440px]" />

            {/* Hover Tooltip */}
            {hoveredName && (
              <div
                style={{ left: tooltipPos.x + 12, top: tooltipPos.y - 28 }}
                className="pointer-events-none absolute z-20 px-2.5 py-1 bg-black/90 text-white text-xs font-semibold border border-white/25 whitespace-nowrap"
              >
                {hoveredName} — Click for news
              </div>
            )}

            {/* Globe Controls */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  zoomRef.current = Math.max(1.75, zoomRef.current - 0.35);
                }}
                aria-label="Zoom In"
                className="p-2 bg-black/75 text-white border border-white/20 hover:bg-black cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  zoomRef.current = Math.min(4.2, zoomRef.current + 0.35);
                }}
                aria-label="Zoom Out"
                className="p-2 bg-black/75 text-white border border-white/20 hover:bg-black cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  zoomRef.current = 2.85;
                  focusGlobeOn(selectedCountry.lat, selectedCountry.lng, selectedCountry.isoNumeric);
                }}
                aria-label="Reset View"
                className="p-2 bg-black/75 text-white border border-white/20 hover:bg-black cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 text-white text-[10px] font-bold uppercase tracking-widest border border-white/20">
              Drag to Rotate • Click Country
            </div>
          </div>

          {/* Right: Searchable Country Dropdown + Selected Country Headlines */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[var(--background)] border border-[var(--border-color)] p-4 space-y-3">
              <label className="block text-[11px] font-black uppercase tracking-widest text-[var(--muted)]">
                Select Country Desk
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative flex items-center border border-[var(--border-color)] px-3 py-2 bg-[var(--surface)]">
                  <Search className="w-4 h-4 text-[var(--muted)] mr-2 shrink-0" />
                  <input
                    type="text"
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder="Type country (e.g. Bangladesh)..."
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>

                <select
                  value={selectedCountry.slug}
                  onChange={(e) => {
                    const found = COUNTRIES.find((c) => c.slug === e.target.value);
                    if (found) handleSelectCountry(found);
                  }}
                  className="border border-[var(--foreground)] bg-[var(--background)] px-3 py-2 text-xs font-bold outline-none cursor-pointer"
                >
                  {filteredCountries.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name} ({c.continent})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Selected Country Live Headlines */}
            <div className="bg-[var(--background)] border border-[var(--foreground)] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)] block">
                      {selectedCountry.continent} Desk
                    </span>
                    <h3 className="font-editorial text-xl font-bold leading-none">
                      {selectedCountry.name}
                    </h3>
                  </div>
                </div>
                <Link
                  href={`/country/${selectedCountry.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--foreground)] text-[var(--background)] text-xs font-bold uppercase tracking-wider hover:opacity-85 transition-opacity"
                >
                  <span>Open {selectedCountry.name} Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {countryArticles.length > 0 ? (
                <div className="divide-y divide-[var(--border-color)]">
                  {countryArticles.slice(0, 3).map((art) => (
                    <Link
                      key={art.id}
                      href={`/news/${art.slug}`}
                      className="py-3 flex gap-3 items-start group first:pt-0 last:pb-0"
                    >
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-20 h-14 object-cover shrink-0 bg-[var(--surface)]"
                      />
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                          {art.category} • {formatRelativeTime(art.publishedAt)}
                        </span>
                        <h4 className="font-editorial text-sm font-bold leading-snug group-hover:underline">
                          {art.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center space-y-2">
                  <p className="text-sm text-[var(--muted)]">
                    No breaking dispatches archived for {selectedCountry.name} yet today.
                  </p>
                  <Link
                    href={`/country/${selectedCountry.slug}`}
                    className="inline-block text-xs font-bold underline"
                  >
                    Visit {selectedCountry.name} Desk →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
