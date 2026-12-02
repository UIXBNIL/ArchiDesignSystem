import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Maps, type MapMarker, type MapType } from '../components/Maps';

interface MapsStoryArgs {
  mapType: MapType;
  zoom: number;
  width: number;
  height: number;
}

const SAMPLE_MARKERS: MapMarker[] = [
  { id: 'scbd', label: 'Studio Archi SCBD', xPercent: 44, yPercent: 48, address: 'Jakarta Selatan' },
  { id: 'menteng', label: 'Hub Menteng', xPercent: 72, yPercent: 34, address: 'Jakarta Pusat' },
];

function MapsStoryAdapter(args: MapsStoryArgs) {
  const [mapType, setMapType] = useState<MapType>(args.mapType);
  const [zoom, setZoom] = useState(args.zoom);

  return (
    <Maps
      mapType={mapType}
      onMapTypeChange={setMapType}
      zoom={zoom}
      onZoomChange={setZoom}
      markers={SAMPLE_MARKERS}
      width={args.width}
      height={args.height}
    />
  );
}

const meta: Meta<typeof MapsStoryAdapter> = {
  title: 'Component/Maps',
  component: MapsStoryAdapter,
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        language: 'tsx',
        transform: (_code: string, ctx: { args: MapsStoryArgs }) => {
          const a = ctx.args;
          return `import { Maps } from './components';\n\n<Maps defaultMapType="${a.mapType}" defaultZoom={${a.zoom}} markers={[...]} width={${a.width}} height={${a.height}} />`;
        },
      },
    },
  },
  argTypes: {
    mapType: {
      control: { type: 'inline-radio' },
      options: ['default', 'satellite'],
    },
    zoom: { control: { type: 'range', min: 10, max: 20, step: 1 } },
    width: { control: { type: 'number', min: 300, max: 800, step: 20 } },
    height: { control: { type: 'number', min: 300, max: 600, step: 20 } },
  },
};

export default meta;
type Story = StoryObj<typeof MapsStoryAdapter>;

export const Default: Story = {
  args: {
    mapType: 'default',
    zoom: 14,
    width: 520,
    height: 340,
  },
};

export const DefaultVsSatellite: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Maps defaultMapType="default" markers={SAMPLE_MARKERS} width={320} height={300} />
      <Maps defaultMapType="satellite" markers={SAMPLE_MARKERS} width={320} height={300} />
    </div>
  ),
};
