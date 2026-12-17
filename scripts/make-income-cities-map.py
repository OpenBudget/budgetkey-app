#!/usr/bin/env python3
"""Makes the income page's city map (projects/budgetkey/src/assets/income/cities.geo.json) from a GeoJSON of the
cities' boundaries with their employees' income tax.

The input is a GeoJSON FeatureCollection (e.g. from OpenStreetMap, through overpass-turbo) whose features have
`name:he` (or `name`), optionally `name:ar`, and `income` - the income tax paid by the city's employees, in ₪.

    python3 scripts/make-income-cities-map.py cities-with-income.geojson

It keeps only the names and income, simplifies the boundaries (with mapshaper, through npx) to about a tenth of their
points, and winds the rings the way d3-geo expects: outer rings clockwise, holes counter-clockwise (otherwise d3 takes a
city for the whole globe but it). Update mapData's year in income-manual-data.json too.
"""
import json
import os
import subprocess
import sys
import tempfile

OUT = os.path.join(os.path.dirname(__file__), '..', 'projects', 'budgetkey', 'src', 'assets', 'income', 'cities.geo.json')


def area(ring):
    return sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1])) / 2


def orient(ring, clockwise):
    # With longitude as x and latitude as y, a clockwise ring has a negative area
    return ring if (area(ring) < 0) == clockwise else ring[::-1]


def main(src):
    with open(src) as f:
        collection = json.load(f)
    slim = {'type': 'FeatureCollection', 'features': [
        {
            'type': 'Feature',
            'properties': {
                'name': feature['properties'].get('name:he') or feature['properties']['name'],
                'name_ar': feature['properties'].get('name:ar'),
                'income': feature['properties']['income'],
            },
            'geometry': feature['geometry'],
        }
        for feature in collection['features']
    ]}
    with tempfile.TemporaryDirectory() as tmp:
        slim_path = os.path.join(tmp, 'slim.json')
        simplified_path = os.path.join(tmp, 'simplified.json')
        with open(slim_path, 'w') as f:
            json.dump(slim, f, ensure_ascii=False)
        subprocess.run(['npx', '-y', 'mapshaper@0.6', slim_path, '-simplify', '8%', 'keep-shapes',
                        '-o', 'format=geojson', 'precision=0.0001', simplified_path], check=True)
        with open(simplified_path) as f:
            simplified = json.load(f)
    for feature in simplified['features']:
        geometry = feature['geometry']
        polygons = [geometry['coordinates']] if geometry['type'] == 'Polygon' else geometry['coordinates']
        polygons = [[orient(polygon[0], True)] + [orient(ring, False) for ring in polygon[1:]] for polygon in polygons]
        geometry['coordinates'] = polygons[0] if geometry['type'] == 'Polygon' else polygons
    with open(OUT, 'w') as f:
        json.dump(simplified, f, ensure_ascii=False, separators=(',', ':'))
    print(f'Wrote {len(simplified["features"])} cities to {os.path.normpath(OUT)}')


if __name__ == '__main__':
    main(sys.argv[1])
